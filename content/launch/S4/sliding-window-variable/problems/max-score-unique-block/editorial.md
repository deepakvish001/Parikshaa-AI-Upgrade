## Problem

**Given the points `p[1..n]` of `n` quiz rounds, all at least 1, find the block of consecutive rounds in which no score appears twice and whose total is as large as possible. Print that total.**

```
Input:
7
4 1 2 1 50 50 7

Output:
57
```

The last 2 rounds, 50 and 7, have different scores and total 57. Longer blocks with no repeat exist, such as `4 1 2` and `2 1 50`, but their totals are only 7 and 53. No block can contain both 50s.

## Understand The Problem

Let's not jump to code. This problem looks like a famous one, and the difference is exactly where people slip.

- **A block is a stretch of rounds in a row.** Rounds 3 to 6 is a block; rounds 3, 4 and 6 is not.
- **A block is allowed when all its scores are different.** One score appearing twice anywhere inside the block, even far apart, rules the block out.
- **We maximise the total, not the length.** The famous problem asks for the longest block with no repeat. Here a short block of big scores can beat a long block of small ones.
- **Every score is at least 1.** There are no zeros and no negative scores. This fact will make the solution simple.

Here is Sample 1 with every round numbered:

| round | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| points | 4 | 1 | 2 | 1 | 50 | 50 | 7 |

The score 1 appears in rounds 2 and 4, so no allowed block contains both. The score 50 appears in rounds 5 and 6, which are neighbours, so no allowed block contains both, and the league is cut in 2 parts: rounds 1 to 5, and rounds 6 to 7. In the second part `50 7` is allowed and totals 57. In the first part the best is `2 1 50` with 53.

> **Note:** In an interview, when a problem sounds like one you know, say out loud what is being optimised: "longest" or "largest total". Reusing the code of the famous version without changing what it compares is the most common way to fail this one.

The shape of the solution, before we know it:

```
read n and p[1..n] -> walk the rounds once with a window, a set and a running total -> print 1 total
```

### Questions about the input

- How many rounds? **From 1 to 2 · 10^5.**
- How big is a score? **From 1 to 10^9.** Always positive.
- Can scores repeat? **Yes,** and that is the whole point. They can repeat next to each other or far apart.
- Can all scores be the same? **Yes.** Then every allowed block is a single round.

### Questions about the output

- What do we print? **1 integer: the largest total.**
- What is the smallest possible answer? **The largest single score,** because a block of 1 round is always allowed.
- How big can the answer get? Up to `2 · 10^5` different scores, each up to `10^9`, so about `2 · 10^14`. An `int` holds only up to `2,147,483,647`, so 3 scores near `10^9` already break it. **The running total and the best total need 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's try a few leagues by hand.

**Example 1:** Sample 1, `p = 4 1 2 1 50 50 7` → `57`.

**Why this example?** The longest allowed blocks have 3 rounds, and the best block has only 2. A solution that looks for the longest block prints 7 or 53, never 57. The second 50 also forces 3 rounds out of the window at once.

**Example 2:** Sample 2, `p = 8 8 8 8 8` → `8`.

**Why this example?** Every block of 2 rounds repeats 8, so the window can never hold more than 1 round. It checks the case where the window shrinks on every step.

**Example 3:** Sample 3, `p = 1000000000 999999999 1000000000 999999998` → `2999999997`.

**Why this example?** Rounds 2 to 4 are allowed and total `2999999997`, which is more than `2^31 - 1 = 2147483647`. A 32-bit total gives a wrong answer here, on a test you can see.

**Example 4:** `p = 1 2 3 4 5 6 6 90` → `96`.

**Why this example?** The first 6 rounds are all different, a long block of total 21. The best block is `6 90`, 2 rounds with total 96. The gap between "longest" and "largest" is big and plain to see.

Let's start from round 1 and work Example 1 by hand, the slow way first. For each starting round we extend the block to the right, add the points, and stop at the first score that is already in the block:

- Start at round 1: `4`, `4 1`, `4 1 2` with totals 4, 5, 7. Round 4 repeats 1. Stop. Best so far 7.
- Start at round 2: `1`, `1 2` with totals 1, 3. Round 4 repeats 1. Stop.
- Start at round 3: `2`, `2 1`, `2 1 50` with totals 2, 3, 53. Round 6 repeats 50. Best 53.
- Start at round 4: `1`, `1 50` with totals 1, 51. Round 6 repeats 50.
- Start at round 5: `50`. Round 6 repeats 50.
- Start at round 6: `50`, `50 7` with totals 50, 57. End of the league. Best 57.
- Start at round 7: `7`.

The best total is 57.

Observations:

- **A block inside an allowed block is allowed.** Taking rounds away cannot create a repeat. So once a block has a repeat, every longer block that contains it has the same repeat, and each walk above could stop at the first repeat.
- **The stops only move right.** Start 1 stopped at round 4, start 3 at round 6, start 6 at the end. Moving the start right can only push the first repeat further away.
- **For a fixed end, the longest allowed block has the largest total.** All scores are positive. Every allowed block that ends at round `r` sits inside the longest one that ends at `r`, so the longest one adds every score the others add, and more. So for each end we only need 1 block: the one with the leftmost possible start.
- **This is the only place where "longest" helps.** For a fixed end, longest means best. Across different ends, it does not: `2 1 50` is as long as `4 1 2` but 46 points better, and `50 7` is shorter than both and better than both.

So the plan: for each end `r`, find the leftmost start `l` such that `p[l..r]` has no repeat, take the total of `p[l..r]`, and keep the largest total over all `r`.

**A wrong turn first.** This is so close to "the longest block with no repeated value" that the hand reaches for that code: a window with a set, and `best = max(best, r - l + 1)`. To print a total, we keep the total of the window that set the record. On Example 1 the first window of length 3 is `4 1 2` with total 7, and no later window is longer, so it prints 7. **But this gives the wrong answer!** The answer is 57. **Lesson: the window is the same tool, but what you record at each step decides what problem you solve. Compare the thing the question asks about: here the total.**

**A second wrong turn.** With `best = max(best, s)` fixed, someone writes the shrink as "remove `p[l]` from the set, move `l`", and forgets the running total. On Example 1 the total keeps 4 and the first 1 after they leave, then the first 2, 1 and 50 after they leave, so at the end it holds `4 + 1 + 2 + 1 + 50 + 50 + 7 = 115`, the sum of the whole league. It prints 115. **But this gives the wrong answer!** **Lesson: the window has 2 pieces of state, the set and the total. Every time a round enters, both change; every time a round leaves, both change back.**

**A third wrong turn, in the type.** The loop is right and the total is an `int`. On Example 3 the window `999999999 1000000000 999999998` totals `2999999997`, which wraps to `-1294967299` in 32 bits. The best stays at the earlier `1999999999`, and the program prints that. **Lesson: write down the largest total before choosing the type. Here it is about `2 · 10^14`.**

### Brute force

The plain way is the slow hand run: start a block at every round, keep a fresh set and a total, extend to the right, and stop at the first repeat.

```
best = 0
for i = 1 .. n:
    seen = empty set, total = 0
    for j = i .. n:
        if p[j] in seen: break
        seen.add(p[j]), total += p[j]
        best = max(best, total)
print best
```

It is clearly correct: it looks at every allowed block, because the `break` only skips blocks that contain a repeat. It uses a 64-bit total.

How slow is it? When scores repeat often, the walks are short and the brute force is quick. When scores rarely repeat, the walks are long. With all scores different, the walk from every start goes to the end of the league: `n · (n + 1) / 2` set steps. For `1.3 · 10^5` different scores, about `8 · 10^9` steps, and the C++ version runs for more than 20 seconds against a 1 second limit. It is a fine checker for small tests.

Where is the waste? The walk from round `i + 1` rebuilds the set and the total for rounds `i + 1` to the stop, which the walk from round `i` already had. The 2 windows differ only by round `i`. So we can remove round `i` from the old set and subtract its points, instead of starting again.

### Optimal

Keep **1 window** `p[l..r]`, a hash set `seen` of the scores inside it, and the running total `s`. Move `r` from the first round to the last. For each new `r`:

1. **Make room:** while `p[r]` is already in `seen`, remove `p[l]` from `seen`, subtract `p[l]` from `s`, and move `l` right by 1.
2. **Grow:** add `p[r]` to `seen` and to `s`.
3. **Record:** `best = max(best, s)`.

After step 1, the old copy of `p[r]` has left, together with every round before it. So `l` is exactly 1 past the previous round with the same score (or where it already was, if that round had left before). The window `p[l..r]` is then the longest allowed block ending at `r`, and `s` is its total, which by the third observation is the largest total of any allowed block ending at `r`.

Let's walk Example 1 with 0-based indexes, as in the code.

| r | p[r] | dropped | window | s | best |
|---|---|---|---|---|---|
| 0 | 4 | none | 0..0 | 4 | 4 |
| 1 | 1 | none | 0..1 | 5 | 5 |
| 2 | 2 | none | 0..2 | 7 | 7 |
| 3 | 1 | index 0 (4), index 1 (1) | 2..3 | 3 | 7 |
| 4 | 50 | none | 2..4 | 53 | 53 |
| 5 | 50 | index 2 (2), index 3 (1), index 4 (50) | 5..5 | 50 | 53 |
| 6 | 7 | none | 5..6 | 57 | 57 |

The answer is 57. Look at row 3: the 1 that is a repeat is at index 1, and to remove it the window must also remove index 0, which has score 4 and is not a repeat at all. A block is a stretch, so we cannot skip over a round. Look at row 5: the window loses all 3 rounds and its total falls from 53 to 0 before the new 50 comes in.

> **Note:** The order of the 3 steps matters. Make room **before** adding `p[r]` to the set, or the set will think `p[r]` repeats itself. Record **after** adding it, or the block ending at `r` is never compared.

**Why is it fast?** Each round enters the window once (when `r` reaches it) and leaves at most once (when `l` passes it). `r` moves `n` times and `l` at most `n` times in total. The `while` loop does at most `n` steps over the whole run, not per round. Each step is 1 hash set operation, `O(1)` on average, so the whole run is `O(n)`.

**C++.**

```cpp
unordered_set<long long> seen;
seen.reserve(2 * n);
int l = 0;
long long s = 0, best = 0;
for (int r = 0; r < n; r++) {
    long long x = p[r];
    while (seen.count(x)) {
        seen.erase(p[l]);
        s -= p[l];
        l++;
    }
    seen.insert(x);
    s += x;
    best = max(best, s);
}
```

`seen.count(x)` is 1 if `x` is in the window and 0 if not. `seen.reserve(2 * n)` makes room for every score at once, so the set does not keep rebuilding as it grows. `s` and `best` are `long long`, and so are the scores, so no addition happens in 32 bits.

**Java.**

```java
HashSet<Integer> seen = new HashSet<>();
int l = 0;
long s = 0, best = 0;
for (int r = 0; r < n; r++) {
    int x = p[r];
    while (seen.contains(x)) {
        seen.remove(p[l]);
        s -= p[l];
        l++;
    }
    seen.add(x);
    s += x;
    best = Math.max(best, s);
}
```

The scores fit in `int` (at most `10^9`), so the array can be `int[]`, but `s` and `best` are `long`. `s += x` widens `x` before adding, so it is safe. `seen.remove(p[l])` passes an `int`, which Java boxes to an `Integer` and removes by value; for a `HashSet` there is no `remove(int index)` to confuse it with, unlike a `List`.

**Why is it correct?** Fix an end `r` and let `L(r)` be the leftmost start such that `p[L(r)..r]` has no repeat. By the first observation, every start from `L(r)` to `r` gives an allowed block and every start before `L(r)` does not. Since scores are positive, `p[L(r)..r]` has the largest total among them. Also `L(r + 1) ≥ L(r)`, because an allowed block ending at `r + 1` contains an allowed block ending at `r` with the same start. The loop enters step `r` with `l = L(r - 1)`, and `p[l..r - 1]` has no repeat. Adding `p[r]` can only create a repeat of `p[r]` itself, and the `while` drops rounds from the left exactly until the old copy of `p[r]` is gone. That is the first `l` at which `p[l..r]` has no repeat, so `l = L(r)`, and `s` is its total. Taking the maximum over all `r` gives the best total over all allowed blocks.

**A faster shrink with "last seen".** Instead of dropping rounds one by one, we can store for each score the index where it was last seen, and jump: `l = max(l, last[p[r]] + 1)`. Then the total of `p[l..r]` comes from a prefix sum array: `pre[r + 1] - pre[l]`. This version never loops inside, but it does the same amount of work overall, `O(n)`, and needs a prefix array. The set version keeps the lesson's template; both are fine.

**What if scores could be 0 or negative?** Then the third observation breaks. With a negative score, the longest allowed block ending at `r` might contain a big negative round that a shorter block would skip, so the best block ending at `r` is not always the longest. The window would still find the allowed range of starts, but we would need the best total within that range, which is a "minimum prefix sum over a sliding range", a job for a monotonic deque. Here all scores are at least 1, so the simple version is enough.

**Complexity boxes.** The brute force is `O(n^2)`. Sorting cannot help, since the order of the rounds defines the blocks. A binary search for each end over "does this block repeat?" needs a check that costs `O(length)`, so it is no better. `O(n)` is the best possible, because every score must be read, and the window gets there because the starts only move forward.

## Writing The Solution

If the table is clear, the code is short. Sanity checks first:

- Does the `while` loop run **before** `p[r]` is added to the set?
- Does it remove `p[l]` from the set **and** subtract it from `s`?
- Is it a `while`, so that several rounds can leave at once?
- Is `best` updated with the total, not with the length?
- Are `s` and `best` 64-bit?
- Is the input read fast? 2 · 10^5 numbers need `ios::sync_with_stdio(false)` in C++ and the `In` class in Java.

**About the input size.** A league of 2 · 10^5 scores of 10 digits each would be about 2.2 MB, over the size our tests allow. So the longest tests use short scores (from 1 to 20, or from 1 to 1000), the tests where no score repeats use the scores 1 to `n` and stop at 1.3 · 10^5 rounds, and the tests with scores near 10^9 stop at 8 · 10^4 rounds. That still gives totals far above `2^31 - 1`, and windows long enough to make the brute force crawl.

**Test it against the brute force.** A stress test makes a window trustworthy quickly: random leagues with `n` up to 10, scores from 1 to 5 so that repeats are common, sometimes with 1 big score like 100 so that "longest" and "largest" disagree, and the brute force as the judge. It catches the missing subtraction at once, because almost every random league drops a round. It catches the "longest block" mix-up as soon as a big score sits in a short block. It will not catch the `int` total, which needs scores near `10^9` on purpose; Sample 3 and the large hidden tests do that.

**What overflow looks like.** On Sample 3, a Java solution with `int s` and `int best` prints `1999999999`. The window `999999999 1000000000 999999998` totals `2999999997`, which becomes `-1294967299` in an `int`, so it never beats the earlier `1999999999`. The program prints a believable number and is wrong.

[[code-tabs]]

The C++ and Java code match step by step: read the scores, run the window with a hash set and a running total, print `best`. The Python version uses a `set` and the same loop; its integers never overflow. The C version has no hash set, so it first renames every score to its position among the sorted different scores and keeps a plain array of flags "is this score in the window?". JavaScript uses a `Set`, and its numbers hold every whole number up to about `9 · 10^15` exactly, so totals of about `2 · 10^14` are safe.

## Testing / Reflection

Let's run the code on Sample 1. We watch rounds enter the window, rounds leave when a score would repeat, and the best total grow.

[[visual:fresh-streak-dry-run]]

The window total goes 4, 5, 7, then drops to 3 after the second 1 pushes out 2 rounds, rises to 53, falls to 50 after the second 50 pushes out 3 rounds, and ends at 57. The answer is 57.

**Time complexity:** `O(n)` on average. `r` moves `n` times and `l` at most `n` times, each with 1 hash set operation. For `n = 2 · 10^5` that is about `4 · 10^5` set steps, against about `8 · 10^9` for the brute force on a league with no repeats.

**Space complexity:** `O(n)` for the set, which holds at most 1 entry per score in the window.

Interesting observations:

- **The same window answers several questions.** Longest block with no repeat, largest total with no repeat, number of blocks with no repeat: each is the same loop with a different line at the record step.
- **Positive scores make "longest" and "best" agree for a fixed end.** That is why one window per end is enough. Across ends they disagree, which is why we compare totals.
- **The window carries 2 pieces of state.** A set for the rule, a total for the answer. Each must be updated on the way in and on the way out.
- **A repeat far away can still force many rounds out.** The window can only drop from the left, so everything before the old copy goes too, even rounds that broke no rule.
- **The answer is a sum of up to 2 · 10^5 big scores.** Sums of a window almost always need 64 bits at these limits.

How we tested it:

- The brute force, with a fresh set for each start, checked every small test.
- Leagues with a long block of small different scores followed by a short block of big scores catch answering with the longest block.
- Leagues where a dropped round has a big score catch forgetting to subtract.
- Sample 3 and leagues of scores near 10^9 catch an `int` total.
- Leagues where no score repeats, up to 1.3 · 10^5 rounds, make the brute force walk about `8 · 10^9` steps and give the largest totals.
- Leagues where every score is the same check that the answer can be a single round.

Common mistakes:

- Recording `r - l + 1` (or the total of the longest window) instead of the total.
- Removing a leaving round from the set but not subtracting its points.
- Adding `p[r]` to the set before the `while`, so it always finds itself.
- Shrinking with an `if`, which drops only 1 round when several must go.
- Keeping `s` or `best` in a 32-bit `int`.
- Making an array indexed by score, which would need `10^9` entries.

Related problems in this chapter: `longest-k-distinct-letters` (the same window with a count map, recording the longest window), `subarrays-at-most-k-repeats` (the rule "no value more than `k` times", counting blocks instead of maximising) and `longest-subarray-sum-equals-nonneg` (a window driven by a total instead of a set).

Interview follow-ups:

- **What if a score may appear up to `k` times?** Replace the set by a count map and shrink while `cnt[p[r]] > k`. The rest is the same.
- **What if scores can be negative?** For a fixed end the allowed starts are still a range, but the best start inside it is the one with the smallest prefix sum; keep those prefix sums in a monotonic deque that slides with the window.
- **What if we must also print where the best block starts and ends?** Store `l` and `r` whenever `best` improves. On ties, decide with the interviewer whether the first or the last block is wanted.
- **What if the league is a circle?** Run the window over the scores written twice and never let the window grow past `n` rounds.
- **What if the scores are small, say at most 1000?** Use a plain array of flags instead of a hash set; it is faster and needs no hashing.

**Revision card:** window `[l, r]` with a hash set and a 64-bit total; while `p[r]` is in the set, remove `p[l]` from both and move `l`; add `p[r]` to both; `best = max(best, total)`; `O(n)`; traps: comparing lengths, not subtracting, `int` totals.

**When a window problem sounds familiar, keep the loop and check the record line: the question decides whether you compare lengths, counts or totals.**
