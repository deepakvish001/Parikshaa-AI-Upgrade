## Problem

**Given the visitor forecasts `v[1..n]` of `n` days and a block length `k`, choose 2 blocks of exactly `k` consecutive days that do not share a day, and print the largest total of visitors over the `2k` chosen days.**

```
Input:
7 2
4 1 6 2 2 7 3

Output:
18
```

The blocks of 2 days total `5, 7, 8, 4, 9, 10` (starting on days 1 to 6). Days 3 to 4 (`6 + 2 = 8`) and days 6 to 7 (`7 + 3 = 10`) give 18. Days 5 to 6 (`9`) and days 6 to 7 (`10`) would give 19, but they share day 6, so that pair is not allowed.

## Understand The Problem

Let's not jump to code. First let's say exactly what is chosen and what is added.

- **A block** is `k` days in a row: days `s, s + 1, ..., s + k - 1`. Its total is the sum of the forecasts on those days.
- **2 blocks** are chosen, 1 for the book fair and 1 for the food fest. Both have the same length `k`.
- **They must not share a day.** If one block starts on day `a` and the other on a later day `b`, then the first block covers days `a` to `a + k - 1`, so `b` must be at least `a + k`. When `b = a + k` the blocks touch, and that is allowed.
- **The order does not matter.** "Book fair first, food fest second" and the other way round give the same total. So we can always call the block that starts earlier "the first block".

The answer is 1 number: the best total of the 2 blocks together.

Here is Sample 1 as a table. Row `w` holds the total of the block of 2 days that starts on that day:

| start day | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| v (visitors) | 4 | 1 | 6 | 2 | 2 | 7 | 3 |
| w (block of 2) | 5 | 7 | 8 | 4 | 9 | 10 | - |

Day 7 has no block of 2 starting on it, because there is no day 8. So there are `n - k + 1 = 6` blocks. The 2 largest totals are 10 (start 6) and 9 (start 5), but those 2 blocks share day 6. The best allowed pair is 8 (start 3) and 10 (start 6): `18`.

> **Note:** "Do not share a day" means the starts must be at least `k` apart, not 1 apart. 2 blocks of 2 days that start on days 5 and 6 are different blocks, but they overlap on day 6. Before coding, say the rule as a formula: `b ≥ a + k`.

The shape of the solution, before we know it:

```
read n, k and v[1..n] -> total of every block of k days -> best pair of totals with starts k apart -> print 1 number
```

### Questions about the input

- How many days? **From 2 to 2 · 10^5.**
- How long is a block? **At least 1 day, and `2k ≤ n`,** so 2 blocks always fit.
- How big is a forecast? **From 0 to 10^9.** It is never negative, but it can be 0.
- Can `2k = n`? **Yes.** Then the 2 blocks fill every day, and only 1 pair is possible.
- Can `k = 1`? **Yes.** Then a block is 1 day, and the answer is the 2 largest forecasts, because 2 different days never share a day.

### Questions about the output

- How many numbers? **Exactly 1.**
- How big can it get? Each block has at most `10^5` days (because `2k ≤ 2 · 10^5`), and each day at most `10^9` visitors, so the 2 blocks together have at most `2 · 10^5 · 10^9 = 2 · 10^14`. **That needs 64 bits:** `long long` in C++, `long` in Java. A 32-bit `int` stops at `2,147,483,647`, about `2.1 · 10^9`, so even 3 busy days can break it.
- Can it be 0? **Yes,** when every forecast is 0.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand. We use 0-based starts from here on, because the code uses them: day 1 is index 0, and the block that starts at index `s` covers indexes `s` to `s + k - 1`.

**Example 1:** Sample 1, `v = 4 1 6 2 2 7 3`, `k = 2` → `18`.

**Why this example?** The 2 largest block totals overlap, so the first idea, "take the 2 biggest numbers in `w`", gives 19 and is wrong. The right pair is not the 2 biggest totals.

**Example 2:** `v = 1 5 5 1`, `k = 2` → `12`.

**Why this example?** The best single block (indexes 1 to 2, total 10) sits right in the middle and leaves only 1 day on each side. No second block of 2 fits next to it. The answer uses 2 blocks that are each worse (6 and 6) but better together. This is the trap for "take the best block first".

**Example 3:** `v = 1 9 9 2`, `k = 1` → `18`.

**Why this example?** With `k = 1` the blocks are single days. Indexes 1 and 2 are next to each other, and that is allowed: touching is not sharing. A solution that demands a gap between the blocks prints 11 here.

**Example 4:** `v = 1 1 9 9 1 1`, `k = 3` → `22`.

**Why this example?** Here `2k = n`, so the only pair is indexes 0 to 2 and 3 to 5: `11 + 11 = 22`. The best single block, indexes 1 to 3 or 2 to 4 with 19, cannot be used at all.

Let's start from index 0 and work out Example 1 by hand. First every block total, with the sliding window: add the day that comes in, take away the day that goes out.

- Index 0 comes in: running sum 4. Not a full block yet.
- Index 1 comes in: `4 + 1 = 5`. The first full block, starts at 0: `w[0] = 5`.
- Index 2 comes in, index 0 goes out: `5 + 6 - 4 = 7`, so `w[1] = 7`.
- Index 3 in, index 1 out: `7 + 2 - 1 = 8`, so `w[2] = 8`.
- Index 4 in, index 2 out: `8 + 2 - 6 = 4`, so `w[3] = 4`.
- Index 5 in, index 3 out: `4 + 7 - 2 = 9`, so `w[4] = 9`.
- Index 6 in, index 4 out: `9 + 3 - 2 = 10`, so `w[5] = 10`.

Now the pairs. The later block starts at `b`, the earlier at `a`, and `a ≤ b - k = b - 2`.

- `b = 2` (total 8): `a` can only be 0 (total 5). Best pair so far `5 + 8 = 13`.
- `b = 3` (total 4): `a` can be 0 or 1, best 7. `7 + 4 = 11`. Still 13.
- `b = 4` (total 9): `a` can be 0, 1 or 2, best 8. `8 + 9 = 17`. Now 17.
- `b = 5` (total 10): `a` can be 0 to 3, best still 8. `8 + 10 = 18`. Now 18.

The answer is 18. Look at the list of allowed `a` values: it grows by exactly 1 each time `b` moves right. `b = 2` allows `{0}`, `b = 3` allows `{0, 1}`, `b = 4` allows `{0, 1, 2}`. That is the key observation.

Observations:

- **Block totals come first.** Every pair is made of 2 values of `w`, so once `w` is built, the days themselves are no longer needed.
- **Building `w` is a fixed-size sliding window.** The first full block ends at index `k - 1`; from then on each step adds 1 day and removes 1 day. There are `n - k + 1` blocks.
- **For a fixed later block, only the best earlier block matters.** If the later block starts at `b`, the answer with it is `w[b] + max(w[0..b - k])`.
- **That maximum is a prefix maximum.** When `b` grows by 1, exactly 1 new start, `b - k`, joins the allowed set, and none leaves. So we can carry the best so far.

**A wrong turn first.** The quick idea: the answer is the 2 largest values of `w`. On Example 1 that is `10 + 9 = 19`, from starts 5 and 4. **But this gives the wrong answer!** Those blocks are indexes 4 to 5 and 5 to 6, and they share index 5 (day 6). The visitors of day 6 would be counted twice, once for each team, but the ground can host only 1 event that day. **Lesson: every pair must be checked against the rule `b ≥ a + k`. A list of totals forgets where each block sits.**

**A second wrong turn.** Fine, the next idea is greedy: give the first team the single best block, then give the second team the best block that does not touch it. On Example 2, `v = 1 5 5 1`, the best block is indexes 1 to 2 (10). The remaining blocks are 0 to 1 and 2 to 3, and both share a day with it, so no second block fits at all. Even if a second block fits, it can be poor. **But this gives the wrong answer!** The answer is 12, from 2 blocks of 6. **Lesson: the best block can stand across the 2 blocks that are best together. Greedy choices that look locally best need a proof, and here there is a counterexample with 4 days.**

**A third wrong turn, smaller but common.** Someone writes the pair rule as `b > a + k`, thinking "the blocks need a free day between them". On Example 3, `v = 1 9 9 2` with `k = 1`, that forbids indexes 1 and 2 and gives `9 + 2 = 11`. **But this gives the wrong answer!** The answer is 18. **Lesson: touching is allowed. The first block ends at `a + k - 1`, so the next free start is exactly `a + k`.**

### Brute force

The plain way: build every block total, then try every pair of starts.

```
w[s] = v[s] + ... + v[s + k - 1] for s = 0 .. n - k
best = 0
for a = 0 .. n - k:
    for b = a + k .. n - k:
        best = max(best, w[a] + w[b])
print best
```

It is clearly correct: every allowed pair `(a, b)` with `b ≥ a + k` is tried, and nothing else is. It uses 64-bit totals.

How slow is it? The number of pairs is about `(n - 2k)^2 / 2`. With `n = 2 · 10^5` and `k = 3`, that is about `2 · 10^10` pairs, and the C++ version runs for more than 10 seconds against a 1 second limit. Even with `k = n / 4 = 5 · 10^4` there are `5 · 10^9` pairs and it takes almost 4 seconds. An even plainer brute force that re-adds the `k` days of each block inside the pair loop is slower still. It is a fine checker for small tests.

Where is the waste? For each later start `b` the inner loop scans `w[0..b - k]` again for its maximum. But that range is the previous range plus 1 new value. We keep recomputing a maximum we already had.

### Optimal

2 passes, each O(n).

**Pass 1: every block total, by sliding.** Keep a running sum `cur`. For each index `i` from 0 to `n - 1`: add `v[i]`; if `i ≥ k`, subtract `v[i - k]`, the day that just left; if `i ≥ k - 1`, the window is full and it is the block that starts at `s = i - k + 1`, so store `w[s] = cur`.

**Pass 2: the best pair.** Walk the later start `s` from `k` to `n - k`. The earlier block may start at any index from 0 to `s - k`. Keep `leftBest`, the maximum of `w[0..s - k]`. Each step adds exactly 1 new candidate, `w[s - k]`:

```
leftBest = max(leftBest, w[s - k])
ans = max(ans, leftBest + w[s])
```

The order inside the step matters: first let `w[s - k]` join, then use `leftBest`. Then the pair with `a = s - k`, the 2 blocks touching, is included.

Let's walk Example 1 with `k = 2`, `w = 5 7 8 4 9 10`:

| s | new candidate w[s - k] | leftBest | w[s] | leftBest + w[s] | ans |
|---|---|---|---|---|---|
| 2 | w[0] = 5 | 5 | 8 | 13 | 13 |
| 3 | w[1] = 7 | 7 | 4 | 11 | 13 |
| 4 | w[2] = 8 | 8 | 9 | 17 | 17 |
| 5 | w[3] = 4 | 8 | 10 | 18 | 18 |

At `s = 5` the new candidate is `w[3] = 4`, smaller than 8, so `leftBest` stays 8. The pair `w[4] + w[5] = 19` is never formed, because `w[4]` joins the candidates only when `s = 6`, and there is no `s = 6`. The overlap rule is built into the index `s - k`.

Example 2, `v = 1 5 5 1`, `k = 2`: `w = 6 10 6`. The loop runs only for `s = 2`: `leftBest = w[0] = 6`, `ans = 6 + 6 = 12`. The middle block `w[1] = 10` is never paired, because no allowed partner exists for it. That is exactly right.

Example 3, `v = 1 9 9 2`, `k = 1`: `w = v`. For `s = 1`: `leftBest = 1`, pair 10. For `s = 2`: `leftBest = 9`, pair 18. For `s = 3`: `leftBest = 9`, pair 11. The answer is 18, and the touching pair (indexes 1 and 2) is the one that wins.

> **Note:** Start `leftBest` and `ans` at 0, not at a very negative number. That is safe here only because every forecast is at least 0, so every pair total is at least 0. If the values could be negative, start both at the first real candidate instead, or at a value below every possible total.

**C++.**

```cpp
vector<long long> w(n - k + 1, 0);
long long cur = 0;
for (int i = 0; i < n; i++) {
    cur += v[i];                    // day i comes in
    if (i >= k) cur -= v[i - k];    // day i - k goes out
    if (i >= k - 1) w[i - k + 1] = cur;
}
long long leftBest = 0, ans = 0;
for (int s = k; s <= n - k; s++) {
    leftBest = max(leftBest, w[s - k]);
    ans = max(ans, leftBest + w[s]);
}
```

`v`, `w`, `cur`, `leftBest` and `ans` are all `long long`. `max(leftBest, w[s - k])` compiles because both sides have the same type; `max` of a `long long` and an `int` does not compile, which is a useful warning sign.

**Java.**

```java
long[] w = new long[n - k + 1];
long cur = 0;
for (int i = 0; i < n; i++) {
    cur += v[i];                    // day i comes in
    if (i >= k) cur -= v[i - k];    // day i - k goes out
    if (i >= k - 1) w[i - k + 1] = cur;
}
long leftBest = 0, ans = 0;
for (int s = k; s <= n - k; s++) {
    leftBest = Math.max(leftBest, w[s - k]);
    ans = Math.max(ans, leftBest + w[s]);
}
```

In Java an `int` that passes `2^31 - 1` does not crash: it wraps around to a negative number and the program prints nonsense with a straight face. `long` everywhere avoids that.

**Why is it correct?** Every allowed pair has a later start `b` and an earlier start `a ≤ b - k`. When the loop is at `s = b`, `leftBest` is exactly `max(w[0..b - k])`, because the candidates `w[0], w[1], ..., w[b - k]` have each joined once, at the steps `s = k, k + 1, ..., b`. So `leftBest + w[b]` is the best total of any pair whose later start is `b`. The loop tries every `b` from `k` (the smallest later start that leaves room for a block before it) to `n - k` (the last start of any block), and `ans` keeps the best of them. Nothing outside the allowed pairs is ever formed, because a candidate `w[a]` joins only when `s ≥ a + k`.

**A mirror view.** You can also split the days at a cut point: the first block lies wholly left of the cut, the second wholly right. Then the answer is the best over all cuts of "best block on the left" plus "best block on the right". That needs a prefix maximum and a suffix maximum of `w`. It gives the same answer and also runs in O(n), but uses 1 more array and 1 more pass. Our version folds the suffix side into the walk itself: the later block is simply `w[s]` at the moment we stand on it. Both views are good to know; the cut view is the one that grows into "3 blocks" in the follow-ups.

**Complexity boxes.** The brute force is O((n - 2k)^2). What could be better? Sorting `w` loses the positions, and positions are the whole difficulty. A binary search needs some order in `w`, and there is none. O(n) is the floor, because every forecast must be read, and 2 straight passes reach it.

## Writing The Solution

If the 2 passes and the table are clear, the code is short. Sanity checks first:

- Does pass 1 store `w[i - k + 1]` only when `i ≥ k - 1`, so the first block is stored at index 0?
- Does pass 1 subtract `v[i - k]` only when `i ≥ k`, never a negative index?
- Does `w` have exactly `n - k + 1` entries?
- Does pass 2 run `s` from `k` to `n - k`, both ends included?
- Does `w[s - k]` join `leftBest` before `leftBest + w[s]` is used, so touching blocks count?
- Are `v`, `w`, `cur`, `leftBest` and `ans` all 64-bit?

**About the input size.** The largest tests have 2 · 10^5 days, close to 900 KB of input, so C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is 1 number, so printing is no concern here.

**Test it against the brute force.** A stress test is the fastest way to trust the index `s - k`. Write a small script that makes random inputs with `n` up to 10 and every legal `k`, runs both programs, and stops at the first difference. It finds the overlap bug (`s - 1` instead of `s - k`) in a few tries, because random small arrays often have their 2 best blocks overlapping. It finds the greedy bug quickly too if you also try inputs where 1 busy run sits in the middle, like `1 5 5 1`. It will not find the `int` overflow, because small random values give small totals; that needs a test with values near `10^9` on purpose.

**What overflow looks like.** In the hidden test with `10^9` visitors on each of 78000 days and `k = 39000`, the answer is 78000000000000. A Java solution with `int` totals wraps already in pass 1: after 3 days the running sum `3 · 10^9` is stored as `-1294967296`. Its final answer has nothing to do with the true one, and no error is reported.

[[code-tabs]]

The C++ and Java code match step by step: read `n`, `k` and the forecasts, slide once to fill `w`, then walk `s` with `leftBest` and `ans`. The C version is the same with `malloc` arrays. JavaScript stores numbers as 64-bit floats, which hold every whole number up to about `9 · 10^15` exactly; our totals stay below `2 · 10^14`, so plain numbers are safe there.

## Testing / Reflection

Let's run the code on Sample 1. First the window slides and fills `w`; then the later block walks to the right while `left_best` remembers the best earlier block.

[[visual:two-blocks-dry-run]]

The block totals become 5, 7, 8, 4, 9, 10. The walk then forms the pairs 13, 11, 17 and 18, and the answer is 18. The pair `9 + 10 = 19` never appears, because those 2 blocks overlap.

**Time complexity:** O(n) for pass 1 and O(n) for pass 2, so O(n) in all. For `n = 2 · 10^5` that is about `4 · 10^5` simple steps, against up to `2 · 10^10` for the brute force.

**Space complexity:** O(n) for `v` and `w`. It can even be O(k): in a single pass, when the window ending at `i` is complete, the block that starts at `i - k + 1 - k` ended exactly `k` steps ago, so a ring of the last `k + 1` totals is enough. With these limits the plain arrays are simpler and fit easily.

Interesting observations:

- **2 windows reduce to 1 array.** Once every window has a total, the days themselves no longer matter; only `w` and the rule `b ≥ a + k` do.
- **"The best partner so far" is a prefix maximum.** The allowed partners for the later block only grow as it moves right, so 1 variable carries them.
- **The overlap rule lives in 1 index.** `w[s - k]` instead of `w[s - 1]` is the whole difference between right and wrong.
- **Greedy is tempting and wrong.** The best block can block both good partners. A counterexample needs only 4 days.
- **Order of updates matters.** Join the new candidate first, then use it, or the touching pair is lost.

How we tested it:

- The brute force, trying every pair, checked every small test.
- Samples 1 and many random tests have the 2 best blocks overlapping, which catches letting the blocks share days.
- Sample 2, 2 hand-made edge tests and the `straddle` tests put 1 very busy run in the middle of a stretch of exactly `2k` busy days, which catches taking the best block first.
- Sample 3 and tests with `k = 1` check that touching blocks are allowed.
- Tests with `2k = n` leave only 1 possible pair.
- Days with `10^9` visitors, up to a total of `7.8 · 10^13`, catch `int` totals.
- 2 · 10^5 days with a small `k` give about `2 · 10^10` pairs, which catches the all-pairs search.

Common mistakes:

- Letting the blocks overlap by using `w[s - 1]` or by taking the 2 largest totals.
- Taking the single best block first and then a partner.
- Requiring a free day between the blocks (`b > a + k`).
- Using `leftBest` before adding `w[s - k]` to it, which loses the touching pair.
- Keeping the totals in a 32-bit `int`.
- Off-by-one in the window: storing `w` before the first `k` days are in, or a loop that stops at `s < n - k` and loses the last block.

Related problems in this chapter: `window-sums-printout` (pass 1 on its own: print every window total), `max-points-ends-k-cards` (a window of fixed size chosen from 2 ends) and `min-diff-k-students` (a fixed window over sorted values).

Interview follow-ups:

- **What if the blocks have different lengths, `k1` for the book fair and `k2` for the food fest?** Now the order matters. Build `w1` and `w2`, run the walk once with the `k1` block first and once with the `k2` block first, and take the better answer.
- **What if you must also print which days were booked?** Keep the start of `leftBest` next to its value, and when `ans` improves, save that start and `s`. For ties, decide with the interviewer which pair to print, for example the earliest.
- **What if there are 3 teams?** Use the cut view: for the middle block at start `m`, add the best block that ends before `m` (a prefix maximum) and the best block that starts after `m + k - 1` (a suffix maximum). That is O(n) with 2 helper arrays.
- **What if a forecast can be negative (a day of loss)?** The idea is the same, but start `leftBest` and `ans` at the first real candidate, not at 0.
- **What if the blocks may overlap, but a shared day counts only once?** Then 2 overlapping blocks form 1 longer stretch, and the problem changes: you compare the best pair of separate blocks with the best stretch of length between `k + 1` and `2k - 1`.

**Revision card:** slide once to get `w[s]`; walk `s = k..n - k`; `leftBest = max(leftBest, w[s - k])`, then `ans = max(ans, leftBest + w[s])`; O(n); 64-bit; never pair overlapping blocks, never take the best block first.

**When 2 windows must not overlap, fix the later one and carry the best earlier one: the index `s - k` is the whole rule.**
