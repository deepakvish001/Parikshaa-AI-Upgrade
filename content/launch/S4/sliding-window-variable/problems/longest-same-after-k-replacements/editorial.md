## Problem

**Given a string `s` of `n` uppercase letters (bead colours) and a number `k`, find the length of the longest block of letters in a row that can be made all one letter by changing at most `k` of them.**

```
Input:
9 1
BRRGRRBRR

Output:
5
```

Beads 2 to 6 (counting from 1) are `RRGRR`. Repaint the `G` red, 1 repaint, and they become `RRRRR`, a block of length 5. Every block of 6 beads has at most 4 beads of one colour, so it would need at least 2 repaints, and `k = 1`. So the answer is 5.

## Understand The Problem

Let's not jump to code. Let's first find out what a block "costs".

Take any block `s[l..r]`. We want all its beads in one colour, and we may repaint some of them. Which colour should we aim for? **The colour that already appears most often in the block**, because then the fewest beads need paint. If the block has length `L` and its most common colour appears `top` times, the cost is:

```
repaints needed = L - top
```

For `RRGRR`: `L = 5`, `top = 4` (the R's), so 1 repaint. For `BRRG`: `L = 4`, `top = 2`, so 2 repaints.

So the question becomes: **the longest block with `L - top ≤ k`**. That is a window rule, and the rest of the problem is about keeping `L` and `top` cheaply as the window moves.

Some facts about the rule:

- **Growing a block never lowers its cost.** Adding a bead adds 1 to `L` and at most 1 to `top`, so `L - top` goes up by 0 or 1. Shrinking never raises the cost.
- **So the rule is monotone,** and the variable-size window from the lesson applies: grow on the right, shrink on the left while the cost is above `k`.
- **`k` can be 0.** Then only blocks that are already one colour count, and the answer is the longest run.
- **`k` can be as large as `n`.** Then the whole toran can be repainted, and the answer is `n`.

The shape of the solution, before we know it:

```
read n, k, s -> slide a window whose cost (length - top count) stays <= k -> remember the longest -> print it
```

> **Note:** Many window problems hide a "cost" formula. Find it before you code: here, cost = length minus the most common letter's count. Once the cost is a number that only grows as the window grows, the window method is ready to use.

### Questions about the input

- How long is the string? **From 1 to 2 · 10^5.**
- Which characters? **Only `A` to `Z`,** so a count array of 26 is enough.
- How big is `k`? **From 0 to `n`.**
- Must we use all `k` repaints? **No,** at most `k`.

### Questions about the output

- Is there always an answer? **Yes,** at least 1, since a single bead is one colour.
- Can the answer be `n`? **Yes,** when `n - top(whole string) ≤ k`.
- Do we print the colour or the block? **No,** only the length.

Short questions, but each one changes the code: the cost formula, the count array, and no special cases for `k = 0` or `k = n`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some cases by hand.

**Example 1:** `k = 1`, `s = BRRGRRBRR` → `5`.

**Why this example?** The best block has the repainted bead in its middle. The window has to shrink once early (`BRRG` costs 2) and then slide. Two different blocks cost exactly 1, so it checks that "at most" includes "equal".

**Example 2:** `k = 0`, `s = GGBBBGR` → `3`.

**Why this example?** With no paint, the answer is the longest run, `BBB`. It checks that the cost formula gives 0 for a run and that `k = 0` needs no special case.

**Example 3:** `k = 3`, `s = PQRS` → `4`.

**Why this example?** Every colour appears once, so `top = 1` and the whole string costs `4 - 1 = 3 = k`. The answer is the whole string. A solution that counts colours instead of beads allows `k + 1 = 4` colours and also prints 4 here, by luck. `AABBB` will show where it fails.

Let's start from index 0 on Example 1 (0-based) and grow a window, writing its length, its top count and its cost:

- `right = 0`: `B`. `L = 1`, `top = 1`, cost 0. Best 1.
- `right = 1`: `BR`. `L = 2`, `top = 1`, cost 1. Best 2.
- `right = 2`: `BRR`. `L = 3`, `top = 2`, cost 1. Best 3.
- `right = 3`: `BRRG`. `L = 4`, `top = 2`, cost 2 > 1. Drop `B` → `RRG`, cost 1. `left = 1`.
- `right = 4`: `RRGR`. `L = 4`, `top = 3`, cost 1. Best 4.
- `right = 5`: `RRGRR`. `L = 5`, `top = 4`, cost 1. Best 5.
- `right = 6`: `RRGRRB`. `L = 6`, `top = 4`, cost 2. Drop `R` → `RGRRB`, `L = 5`, `top = 3`, cost 2. Drop `R` → `GRRB`, cost 2. Drop `G` → `RRB`, cost 1. `left = 4`.
- `right = 7`, `right = 8`: `RRBR` cost 1, `RRBRR` cost 1, length 5. Best stays 5.

The best is 5. Correct.

Observations:

- **The cost of a block is `L - top`.** The colour to paint with is always the block's most common colour.
- **For each right end, the best start is the smallest `left` with cost at most `k`,** and `left` never moves backward.
- **Computing `top` after a shrink is the awkward part.** When a bead leaves, the most common colour might change, and finding the new maximum means looking at all 26 counts.
- **We only care about the longest window.** That will let us keep `top` lazily, as we will see.

### Brute force

The plain way tries every start and extends to the right.

```
best = 0
for l = 0 to n - 1:
    count = 26 zeros, top = 0
    for r = l to n - 1:
        count[s[r]]++, top = max(top, count[s[r]])
        if (r - l + 1) - top > k: break    // longer blocks from l cost even more
        best = max(best, r - l + 1)
print best
```

It is correct: from each start it finds the longest block with cost at most `k`, and the `break` is safe because the cost never drops as the block grows.

How slow is it? When `k` is large, or the string is one colour, nothing ever costs more than `k`, and every start walks to the end: `n · (n + 1) / 2` steps, about **`2 · 10^10`** for `n = 2 · 10^5`. That is many seconds in any language, against a limit of 1 second in C++. Our tests have `k` close to `n` and strings of one colour. A version that recounts all 26 colours for every block is even worse, `26` times more. On small tests the brute force is our checker, `brute.py`.

> **Note:** A brute force that "stops when it fails" is only as fast as its worst input. Look for the input where nothing fails. Here: a large `k`, which is a perfectly normal input.

### Optimal

The window keeps `count[26]` for the beads inside `s[left..right]`. For each `right`:

1. **Add `s[right]`:** `count[s[right]]++`.
2. **Update `top`:** the new bead's colour is the only count that went up, so `top = max(top, count[s[right]])`.
3. **Shrink while the cost is above `k`:** while `(right - left + 1) - top > k`, do `count[s[left]]--` and `left++`.
4. **Record** `best = max(best, right - left + 1)`.

Step 2 is easy because adding one bead can only raise one count. The problem is step 3: when a bead leaves, its colour's count drops, and maybe it was the top colour. The honest fix is to recompute `top` as the maximum of the 26 counts after every removal. That is O(26) per step, about `26 · 2n ≈ 10^7` operations, and it is perfectly fast enough. You may write it that way.

But there is a neater idea, and it is worth understanding: **we never need to lower `top` at all.** Keep `top` as the largest count seen in **any** window so far.

Why is a "stale" `top` safe? Think about what we want: only the **longest** valid window. When `top` is stale, it is **larger** than the true top count of the window, so the check `length - top ≤ k` is too kind. What does that kindness do?

- **The window never gets shorter.** After each step, `length - top ≤ k`. The next bead adds 1 to the length and at most 1 to `top`, so the cost is at most `k + 1`, and removing 1 bead brings it back to `k`. So the `while` loop removes at most 1 bead per step, and the length never drops.
- **Before the first removal, `top` is exact,** because no count has gone down yet. So every window up to then is truly valid.
- **After a removal, the stale cost sits at exactly `k`.** From then on, adding a bead without raising `top` makes the cost `k + 1`, and one bead leaves: the window **slides** at the same length. The window can **grow** only in a step where `top` itself goes up, and that new `top` is a real count of the colour just added, inside the current window. Then the real cost is `length - top = k`, so that longer window is truly valid.

So every time `best` goes up, the window really has cost at most `k`. While the window slides with a stale `top`, it may hold a block that is not valid, but its length is one we have already seen in a valid window, so recording it changes nothing.

In short: with a stale `top`, the window slides at the best length found so far, and it grows only when a real, larger count appears. The slide at a fixed length is harmless, because we never record a length larger than one we have truly seen.

Let's watch this in Example 1 at `right = 6` and later. Before it, `top = 4`, `left = 1`, length 5. With the stale `top`:

- `right = 6`: length 6, `6 - 4 = 2 > 1`. Remove `s[1] = R`, `left = 2`. Length 5, `5 - 4 = 1`. Stop. (The true top of `RGRRB` is 3, and its true cost 2, but we do not care: length 5 is not new.)
- `right = 7`: length 6, cost by stale top 2. Remove `s[2] = R`, `left = 3`. Length 5.
- `right = 8`: length 6, remove `s[3] = G`, `left = 4`. Length 5: `RRBRR`, whose true cost is 1.

The window slides at length 5, never records more than 5, and the answer is 5. In this version the `while` loop runs at most once per `right`, so an `if` would do the same job; we keep the `while`, because it is the template from the lesson and it stays correct if you later switch to the honest `top`.

**Why is the whole thing correct?** First, every recorded length is real: it is either a length we already had, or a new length reached in a truly valid window, as shown above. Second, the best block is never missed. Let `X = s[a..b]` be a longest valid block. At `right = a` the window ends at `a`, so `left ≤ a`. While `right` moves from `a` to `b`, `left` moves at most 1 bead per step. If `left` is still at most `a` when `right = b`, the window contains `X` and is at least as long. Otherwise, at some step `left` becomes exactly `a`. From then on, every window is a part of `X`, so its real cost is at most the cost of `X`, which is at most `k`; and the stale `top` is at least the real top, so the check passes and nothing more leaves. At `right = b` the window is exactly `X`. Either way, `best` reaches the length of `X`. The brute force agrees on every test.

**Why is it O(n)?** `right` moves `n` times; `left` moves at most `n` times in total. Each step is O(1): no scan over 26 counts at all.

Now the tempting wrong turns.

The first is **counting colours instead of beads**. "I can repaint `k` times, so I can remove `k` colours: keep at most `k + 1` colours in the window." That is the problem `longest-k-distinct-letters` in disguise, and on Example 3 it even prints the right 4. **But this gives the wrong answer!** Take `AABBB` with `k = 1`: 2 colours, at most `k + 1 = 2`, so it says the whole string, 5. But making `AABBB` one colour needs 2 repaints (both `A`s). The right answer is 4 (`ABBB`). The lesson: a repaint fixes one bead, not one colour, so the cost must count beads.

The second is using **the newest bead's count as `top`**: `length - count[s[right]] ≤ k`. It is tempting because `count[s[right]]` is right there. On Example 1, at `right = 3` the new bead is `G` with count 1, so the window `BRRG` looks like it costs 3, and the code shrinks all the way to `G` alone. The `R`s on the left are thrown away, and later windows start too far right. It prints 4 instead of 5. The lesson: the cost uses the most common colour in the window, which is often not the colour that just arrived.

The third is **recording before checking**: `best = max(best, right - left + 1)` before the shrink, with an `if`. On `AB` with `k = 0`, the window `AB` (cost 1) is recorded as 2 before it shrinks. The answer comes out 1 too big. Record after the window is valid.

> **Note:** The "stale maximum" trick works because the question is the longest window. If the question were "count all valid windows" or "print every valid window", a stale `top` would give wrong counts, and you would need the honest maximum.

**C++: the window with a count array and a top that never goes down.**

```cpp
int count[26] = {0};
int top = 0, left = 0, best = 0;
for (int right = 0; right < n; right++) {
    int c = s[right] - 'A';
    count[c]++;
    top = max(top, count[c]);
    while ((right - left + 1) - top > k) {
        count[s[left] - 'A']--;
        left++;
    }
    best = max(best, right - left + 1);
}
cout << best << "\n";
```

**Java: the same with `int[26]`.**

```java
int[] count = new int[26];
int top = 0, left = 0, best = 0;
for (int right = 0; right < n; right++) {
    int c = s.charAt(right) - 'A';
    count[c]++;
    top = Math.max(top, count[c]);
    while ((right - left + 1) - top > k) {
        count[s.charAt(left) - 'A']--;
        left++;
    }
    best = Math.max(best, right - left + 1);
}
System.out.println(best);
```

Note that `count` is indexed with `- 'A'` here, because the beads are uppercase. Using `- 'a'` gives negative indices: an exception in Java and undefined behaviour in C++.

## Writing The Solution

If the stale-`top` argument is clear, the code is short. Sanity checks first:

- Is the cost `length - top`, with `top` a count of beads, not a number of colours?
- Is `top` raised only from the bead just added?
- Is the shrink condition `cost > k`, so a cost of exactly `k` stays?
- Is the length recorded after the shrink?
- Are the indices `s[i] - 'A'`, for uppercase letters?

[[code-tabs]]

All 5 programs keep counts for 26 colours and `top`, the largest count seen so far, grow the window by one bead, drop beads from the left while the window needs more than `k` repaints by that `top`, and keep the longest length. All values are at most `2 · 10^5`, so plain `int` is enough. Java reads the string as one token with the `In` reader.

## Testing / Reflection

Let's run the code on Example 1 and watch the window grow to 5 and then slide.

[[visual:repaint-window-dry-run]]

The window grows to `BRR`, drops the `B` when `BRRG` needs 2 repaints, grows to `RRGRR` with `top = 4`, and then slides 3 times at length 5. The answer is 5.

**Time complexity:** O(n). `right` moves `n` times and `left` at most `n` times, each with O(1) work. With the honest `top` (a scan of 26 counts after each removal) it is O(26 · n), still fast. The brute force is about `2 · 10^10` steps at `n = 2 · 10^5`.

**Space complexity:** O(26) = O(1) for the counts, plus the string.

Interesting observations:

- **The cost of a block is `length - top`.** Everything else follows from that formula.
- **A stale maximum is safe for "the longest".** The window slides at the best length and grows only on a real, larger count.
- **With a stale `top`, the window never shrinks,** so the `while` runs at most once per step.
- **`k = 0` gives the longest run, and `k = n` gives `n`,** with no special case.
- **The binary version of this problem** is `longest-ones-after-k-flips`: two colours, and the cost is simply the number of zeros in the window.

How we tested it:

- The brute force, extending from every start with a count array, checked every small test.
- `AABBB` with `k = 1`, and similar strings, catch counting colours instead of beads.
- Strings where the best block ends on a bead that gets repainted (`AABC`, `k = 1`) catch using the newest bead's count.
- Small cases like `AB` with `k = 0` catch recording before the check.
- `k = 0` on runs, `k = n`, one-colour strings and alternating `ABAB...` cover the extremes.
- `k` close to `n` on 2 · 10^5 beads, and a string of one colour, make the brute force do about `2 · 10^10` steps.

Common mistakes:

- Counting distinct colours instead of using `length - top`.
- Using `count[s[right]]` as `top`.
- Recording the length before the shrink.
- `s[i] - 'a'` on uppercase letters.
- Recounting 26 colours from scratch for every block, which is O(26 · n^2).
- Using the stale `top` in a counting problem, where it gives wrong counts.

Related problems in this chapter: `longest-k-distinct-letters` (a window whose rule is the number of distinct letters, not repaints), `longest-ones-after-k-flips` (the two-colour version), and `longest-at-most-two-kinds` (at most 2 distinct kinds in a window).

Interview follow-ups:

- **What if you must also print the colour and where to repaint?** Remember `left`, `right` when `best` improves, then find the most common colour in that block with one scan, and list the other beads.
- **What if each colour has its own paint cost?** For a target colour `c`, the cost of a block is the total cost of its non-`c` beads. Run one window per colour, 26 windows, each O(n).
- **What if repainting is allowed only to one fixed colour, say red?** Then the cost is the number of non-red beads in the window, exactly the `longest-ones-after-k-flips` window.
- **What if the alphabet is large, like any Unicode?** Use a hash map for counts. The stale-`top` trick still works, since `top` is updated only from the bead just added.
- **What if `k` changes per query?** The answer grows with `k`. For many queries, you can binary search on the answer length and check "is there a window of length `L` with cost `≤ k`" with a fixed-size window.

**Revision card:** cost = `length - top`; `count[26]`, `top` = max count ever seen; add `s[right]`, `top = max(top, count)`; `while length - top > k`: `count[s[left]]--`, `left++`; record the length; O(n). A stale `top` is safe because we want only the longest window.

**First find the cost of a window, then ask which parts of the state you really need: for the longest window, a maximum that never goes down is enough, and it saves a scan at every step.**
