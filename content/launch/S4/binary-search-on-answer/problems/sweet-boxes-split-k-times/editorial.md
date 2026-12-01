## Problem

**Given `n` boxes with `a[1..n]` pieces and at most `k` splits, where one split shares the pieces of one box between 2 new non-empty boxes, find the smallest possible number of pieces in the largest box.**

```
Input:
3 3
45 70 30

Output:
30
```

With the largest box at 30 pieces: the box of 45 needs 1 split (`30 + 15`), the box of 70 needs 2 splits (`30 + 30 + 10`), and the box of 30 needs none. That is exactly 3 splits. A largest box of 29 would need `1 + 2 + 1 = 4` splits.

## Understand The Problem

Let's first understand what one split does. It takes 1 box and leaves 2 boxes. So **every split adds exactly 1 box**, and a box that is split `m` times in total, counting the splits of its new boxes, ends up as `m + 1` boxes. The pieces inside never change; they are only shared out.

Now fix a goal: "no box may have more than `x` pieces". A box of `s` pieces must end as at least `ceil(s / x)` boxes, because each box holds at most `x`. And `ceil(s / x)` boxes are enough: peel off `x` pieces at a time. So the box needs exactly `ceil(s / x) - 1` splits, and the boxes do not affect each other. With whole-number division, `ceil(s / x) - 1` is the same as `(s - 1) / x`.

Here is Sample 1 for a few goals:

| x | 45 | 70 | 30 | splits needed | fits in k = 3? |
|---|---|---|---|---|---|
| 70 | 0 | 0 | 0 | 0 | yes |
| 35 | 1 | 1 | 0 | 2 | yes |
| 30 | 1 | 2 | 0 | 3 | yes |
| 29 | 1 | 2 | 1 | 4 | no |

The box of 30 is the interesting one. With `x = 30` it already fits and needs 0 splits. With `x = 29` it suddenly needs 1. That jump from 3 to 4 is exactly where the answer sits.

> **Note:** "Minimise the largest box" is the pattern **"minimise the maximum"** from the lesson. The question "what is the smallest largest box?" is hard to attack head-on, but "can every box be at most `x`?" has a one-line answer per box.

The shape of the solution, before we know it:

```
read n, k and a[1..n] -> find the smallest x with splitsNeeded(x) <= k -> print x
```

### Questions about the input

- How many boxes? **From 1 to 10^5.**
- How many pieces in a box? **From 1 to 10^9.**
- How many splits? **From 0 to 10^14.** Larger than an `int`: read `k` into `long long` or `long`.
- Must all `k` splits be used? **No.** "At most `k`".
- Can a box of 1 piece be split? **No,** both new boxes need at least 1 piece.
- Are the boxes sorted? **No,** and we do not need them sorted.
- Can a new box be split again? **Yes.** A box of 9 can become `3 + 6`, and then the 6 can become `3 + 3`. Every split, of an old or a new box, counts once against `k`.
- Does the order of the splits matter? **No.** Only how many boxes each original box ends as, and how its pieces are shared, decide the result.

### Questions about the output

- What is printed? **1 number,** the size of the largest box.
- What is the largest answer? **`max(a)`,** when `k = 0`.
- What is the smallest? **1,** a box can never be smaller. Even with `k = 10^14` the answer stops at 1.
- How big can a count of splits get? At `x = 1` every box of `s` needs `s - 1` splits: up to `10^5 · (10^9 - 1)`, about `10^14`. **The count must be 64-bit.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few cases by hand.

**Example 1:** Sample 1, boxes `45 70 30`, `k = 3` → `30`.

**Why this example?** The answer, 30, divides the box of 30 exactly. A count that is off by one when `x` divides `s` goes wrong right at the answer. It also shows boxes needing different numbers of splits: 1, 2 and 0.

**Example 2:** boxes `5 12 7`, `k = 0` → `12`.

**Why this example?** No splits at all. The answer is the largest box as it is. This is the top of the search range, and it checks that `hi = max(a)` can itself be the answer.

**Example 3:** 3 boxes of `1000000000`, `k = 2999999997` → `1`.

**Why this example?** `k` is exactly enough to turn every box into single pieces. The answer is the bottom of the range, 1. It catches a search that starts at 0 and then divides by 0, and `k` itself does not fit in 32 bits.

**Example 4:** 1 box of `9`, `k = 2` → `3`.

**Why this example?** 2 splits make 3 boxes, and `3 + 3 + 3` is the best. A natural greedy, "always cut the biggest box in half", gives `5 + 4`, then `3 + 2 + 4`, so its largest box is 4. This example shows why we do not plan the splits greedily.

Let's work Example 1 by hand, going down from the top.

- `x = 70`: no box is bigger than 70, so 0 splits.
- `x = 45`: the box of 70 needs `ceil(70 / 45) - 1 = 1`. Total 1.
- `x = 35`: 45 needs 1, 70 needs `ceil(70 / 35) - 1 = 1`, 30 needs 0. Total 2.
- `x = 34`: 45 needs 1, 70 needs `ceil(70 / 34) - 1 = 2`, 30 needs 0. Total 3.
- `x = 30`: `1 + 2 + 0 = 3`. Still fits.
- `x = 29`: `1 + 2 + 1 = 4`. Too many. So the answer is 30.

Going down, the count went `0, 1, 2, 3, 3, 4`: it never went down as `x` got smaller. And the answer is the last `x` before the count passed `k`, or in the other direction, the first `x` from below that fits.

Observations:

- **Each box is its own small problem.** For a goal `x`, a box needs `(s - 1) / x` splits, whatever the other boxes do.
- **A bigger goal never needs more splits.** `ceil(s / x)` never increases when `x` grows.
- **So the goals that work form one block at the top:** `A, A + 1, ..., max(a)` work, and everything below `A` does not. The answer is `A`, the first yes.
- **Checking one goal is O(n).** The range of goals is `1..max(a)`, about `10^9` values, so binary search needs about 30 checks.

**A wrong turn first.** "Always split the biggest box into 2 halves; do that `k` times." On Example 4 the box of 9 becomes `5 + 4`, then the 5 becomes `3 + 2`, and the boxes are `3, 2, 4`. **But this gives the wrong answer!** The largest box is 4, and `3 + 3 + 3` gives 3. Halving is a good split when a box gets exactly 1 split, but not when it gets 2 or more: the cuts of one box should all be planned together. **Lesson: once the goal `x` is fixed, the best way to split a box is obvious (peel off `x` at a time). So fix the goal first, and let binary search choose it.**

The halving trap is not a rare corner. Take 1 box of 70 and `k = 2`. Halving gives `35 + 35`, then one 35 becomes `18 + 17`, and the largest box is still 35. Peeling with goal 24 gives `24 + 24 + 22`: the largest box is 24, far better. Halving spends the second split on a box that was already as big as the other half, so the split does not lower the maximum at all. The goal-first view never makes that mistake, because it asks each box only how many parts it needs.

**A second wrong turn.** "A box of `s` pieces needs `s / x` splits." On Example 1 with `x = 30`, that gives `45 / 30 + 70 / 30 + 30 / 30 = 1 + 2 + 1 = 4`, more than 3, so 30 is rejected and the search answers 31. **But this gives the wrong answer!** The box of 30 already fits and needs 0 splits. `s / x` counts 1 too many whenever `x` divides `s`. **Lesson: count boxes first, then splits. A box becomes `ceil(s / x)` boxes, and the splits are 1 less: `(s - 1) / x`.**

### Brute force

The plain way tries goals from the bottom: `x = 1, 2, 3, ...`, counts the splits for each, and stops at the first goal that fits in `k`.

```
for x = 1, 2, 3, ...:
    need = (a[1] - 1) / x + ... + (a[n] - 1) / x
    if need <= k: print x and stop
```

It is correct: the count only goes down as `x` grows, so the first goal that fits is the smallest. It always stops, because at `x = max(a)` the count is 0.

How slow is it? It tries `A` goals, where `A` is the answer, and each costs `n` divisions. With `10^5` boxes of `10^6` pieces and `k = 0`, the answer is `10^6`, so the loop does `10^6 · 10^5 = 10^11` divisions: about 100 seconds against a 1 second limit. Counting from the top instead is just as slow when the answer is small.

Where is the waste? Each try tells us about 1 goal. But the yes/no answers form one block, so a single check in the middle tells us about half of all the goals left.

### Optimal

Turn the question into a decision.

**The decision question:** "Can every box end with at most `x` pieces using at most `k` splits?"

```
splitsNeeded(x) = (a[1] - 1) / x + ... + (a[n] - 1) / x      (whole division)
ok(x) = splitsNeeded(x) <= k
```

**Why the check is monotone.** Take a goal `x` that works and a bigger goal `y > x`. Any box that is at most `x` is also at most `y`, so the same splits that reach goal `x` also reach goal `y`. In numbers: `(s - 1) / y ≤ (s - 1) / x` for every box. So `splitsNeeded(y) ≤ splitsNeeded(x) ≤ k`. **If `x` works, every bigger goal works**, and if `x` fails, every smaller goal fails:

```
x:      1    2   ...  A-1   A    A+1  ...  max(a)
ok(x):  no   no  ...  no    yes  yes  ...  yes
```

We want the **first yes**: the "first true" form of our template.

**Choosing lo and hi.** `lo = 1`: a box always has at least 1 piece, so no goal below 1 can work, and `x = 0` would mean dividing by 0. `hi = max(a)`: with that goal no box is too big and 0 splits are needed, so `hi` surely works. And `hi` can be the answer, when `k = 0` (Example 2), so it must be in the range. We start `ans = hi`, since it is known to work.

**The cap in the check.** At `x = 1` the count can be about `10^14`. That fits in 64 bits but not in 32. We count in `long long` or `long`, and we stop as soon as the count passes `k`: from then on the answer is "no" anyway. With the cap, the count never goes above `k + 10^9`.

**C++.**

```cpp
long long splitsNeededUpTo(const vector<long long>& a, long long x, long long k) {
    long long need = 0;
    for (long long s : a) {
        need += (s - 1) / x;           // ceil(s / x) - 1 splits for this box
        if (need > k) return need;     // already too many: stop
    }
    return need;
}

// in main: "first true", the smallest x with splitsNeededUpTo(x) <= k
long long lo = 1, hi = *max_element(a.begin(), a.end());
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (splitsNeededUpTo(a, mid, k) <= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
```

**Java.**

```java
static long splitsNeededUpTo(long[] a, long x, long k) {
    long need = 0;
    for (long s : a) {
        need += (s - 1) / x;           // ceil(s / x) - 1 splits for this box
        if (need > k) return need;     // already too many: stop
    }
    return need;
}

// in main: "first true", the smallest x with splitsNeededUpTo(x) <= k
long lo = 1, hi = biggest;
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (splitsNeededUpTo(a, mid, k) <= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
```

This is the module's template: a closed range, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, and for "first true" `ans = mid; hi = mid - 1`. Because `lo` starts at 1 and only grows, `mid` is never 0, so the division in the check is always safe.

Let's walk Example 1, `a = 45 70 30`, `k = 3`, so `lo = 1` and `hi = 70`:

| lo | hi | mid | splits needed | fits? | then |
|---|---|---|---|---|---|
| 1 | 70 | 35 | 1 + 1 + 0 = 2 | yes | ans = 35, hi = 34 |
| 1 | 34 | 17 | 2 + 4 + 1 = 7 | no | lo = 18 |
| 18 | 34 | 26 | 1 + 2 + 1 = 4 | no | lo = 27 |
| 27 | 34 | 30 | 1 + 2 + 0 = 3 | yes | ans = 30, hi = 29 |
| 27 | 29 | 28 | 1 + 2 + 1 = 4 | no | lo = 29 |
| 29 | 29 | 29 | 1 + 2 + 1 = 4 | no | lo = 30 |

Now `lo = 30 > hi = 29`, and the loop stops with `ans = 30`. **6 checks.** At `mid = 17` the cap ends the check early: after the box of 70 the count is `2 + 4 = 6`, already above 3, so the box of 30 is never looked at.

Example 3, 3 boxes of `10^9` with `k = 2999999997`: `hi = 10^9`. Every probe says yes, because even `x = 1` needs only `3 · 999999999 = 2999999997` splits, which is exactly `k`. So `hi` walks down: `mid = 500000000`, then `250000000`, and so on, about 30 steps, until `lo = hi = 1`, `mid = 1`, yes, `ans = 1`, `hi = 0`, and the loop ends. A search that started at `lo = 0` would reach `lo = 0, hi = 1`, compute `mid = 0 + (1 - 0) / 2 = 0`, and divide by 0.

**Why the count can really be reached.** The check promises more than a lower limit. For a goal `x`, split each box by peeling off `x` pieces: a box of 70 with `x = 30` becomes `30` and `40`, then the `40` becomes `30` and `10`. That uses exactly `ceil(70 / 30) - 1 = 2` splits, and every new box is non-empty and at most `x`. So when the check says yes, a real plan with that many splits exists, and when it says no, no plan exists, because every box needs at least `ceil(s / x)` boxes. The check is exact in both directions.

**What the count looks like.** Draw `splitsNeeded(x)` against `x`. For one box of 70 it is 69 at `x = 1`, then 34, 23, 17, 13, ... and it reaches 0 at `x = 70`. It is a staircase that only steps down, with wide steps for large `x` and narrow ones for small `x`. The sum over all boxes is again a staircase that only steps down. The answer is the left end of the first step that is at height `k` or lower. Binary search finds it without knowing where any step is.

**Why is the answer correct?** The template keeps one promise: `ans` works, every goal above `hi` that we know of works, and every goal below `lo` fails. At the start `ans = hi = max(a)` works. A yes at `mid` gives `ans = mid` and moves `hi` below it. A no at `mid` means every goal up to `mid` fails (monotone!), so `lo = mid + 1` is safe. When `lo > hi`, `ans` is the first goal that works.

**Complexity, the chapter's way.** **log(range) × check.** The range is `1..max(a)`, at most `10^9` goals, so about 30 checks of O(n) each: about `3 · 10^6` divisions.

> **Note:** Some code writes "first true" half-open, `while (lo < hi)` with `hi = mid` after a yes, and returns `lo`. It is fine on its own, but in this module we use one form only, the closed range with `ans`, so that the "first true" and "last true" versions differ in just one line.

## Writing The Solution

Sanity checks before the code:

- Is the count per box `(s - 1) / x`, not `s / x`?
- Is the check `need <= k`? Using exactly `k` splits is allowed.
- Is `lo = 1`, so `mid` is never 0?
- Is `hi = max(a)` and `ans` started at `hi`?
- Are `k` and the count 64-bit, and does the count stop as soon as it passes `k`?
- Is the input read fast? There can be `10^5` numbers.

**About JavaScript and Python.** The counts stay below `k + 10^9`, so below about `10^14 + 10^9`, far under `2^53`: plain JavaScript numbers are exact, with `Math.floor` for the division. Python integers never overflow, so the Python reference adds the whole sum with `sum((s - 1) // x for s in a)`.

**Test it against the brute force.** A stress test with 1 to 6 boxes of up to 30 pieces and a random `k` finds the `s / x` count at once, because many random goals divide some box. A stress test like that also finds `lo = 0`: any input where `k` is at least the total number of pieces minus `n` makes the answer 1, and the program crashes. Small inputs never find an `int` count; that needs a big test.

**What overflow looks like.** One hidden test has 70000 boxes of `5 · 10^8` to `10^9` pieces and `k = 17501677990028`. The answer is 3. A Java version that counts the splits in an `int` prints 1: near `x = 1` the true count is about `5 · 10^13`, the `int` wraps it to a small or negative number, and the check says "fits" for goals that do not.

**What the crash looks like.** On Example 3 the version with `lo = 0` stops with a "floating point exception" (SIGFPE), the signal Linux sends for an integer division by 0. In C++ that division is undefined behaviour, so the judge's report can vary; in Java the same mistake throws an `ArithmeticException`. Either way the program never prints.

**Two quick checks on any answer.** A test harness can assert 2 facts on every input. First, `splitsNeeded(ans) ≤ k`, and either `ans = 1` or `splitsNeeded(ans - 1) > k`: the answer fits and one less does not. Second, `ans ≥ ceil((a[1] + ... + a[n]) / (n + k))`: after at most `k` splits there are at most `n + k` boxes, so some box holds at least the total divided by `n + k`. For Sample 1 that limit is `ceil(145 / 6) = 25`, and the answer 30 is above it, as it must be. Such checks do not prove a solution right, but they catch many wrong ones on random inputs, even big ones where no brute force can run.

[[code-tabs]]

All 5 versions follow the same steps: read the boxes, find the biggest, search `1..max(a)` with "first true", and count `(s - 1) / x` per box with a 64-bit count that stops as soon as it passes `k`.

## Testing / Reflection

Let's run the code on Sample 1 and watch the range of goals close in on 30.

[[visual:petha-box-dry-run]]

The 6 checks try 35, 17, 26, 30, 28 and 29. Goals 35 and 30 fit in 3 splits; 17, 26, 28 and 29 do not. The first goal that fits is 30.

**Time complexity:** O(n · log(max a)). About `log2(10^9) ≈ 30` checks of O(n) each, about `3 · 10^6` steps for `n = 10^5`.

**Space complexity:** O(n) for the boxes.

Interesting observations:

- **Minimise the maximum = first true.** "The largest box as small as possible" becomes "can every box be at most `x`?", and the yeses start at the answer and go up.
- **Fixing the goal makes the plan obvious.** With `x` known, each box is peeled into pieces of `x`. Without `x`, even 1 box is tricky, as the halving greedy shows.
- **Count boxes, then splits.** `ceil(s / x)` boxes need `ceil(s / x) - 1` splits, which is `(s - 1) / x`. This one formula avoids the most common off-by-one.
- **The boxes do not interact.** The splits needed are a plain sum over the boxes.
- **`lo = 1` is not only correct, it is safe.** It keeps the division away from 0.
- **The search never builds a plan.** It only counts. The plan, peeling off `x` pieces at a time, exists in the proof and can be printed afterwards if someone asks for it.
- **A lower limit for free.** With at most `n + k` boxes in the end, the answer is at least the total pieces divided by `n + k`, rounded up. A good first sanity check on any output.

How we tested it:

- The brute force, trying every goal from 1 up, checked every small test.
- `k = 0` checks that the answer is the biggest box.
- `k` equal to the total pieces minus `n`, and far above it, check the answer 1, and catch `lo = 0`.
- Goals that divide a box exactly, like Sample 1, catch `s / x`.
- 1 box of 9 with 2 splits shows the halving trap; boxes of 1 piece check that they are never split.
- 70000 boxes of up to `10^9` pieces with `k` near `1.75 · 10^13` catch an `int` count.
- 10^5 boxes with answers up to `10^6` catch trying every goal.

Common mistakes:

- Counting `s / x` splits instead of `(s - 1) / x`.
- Starting the search at 0, or computing `mid` in a way that can reach 0.
- Counting splits in an `int`, or reading `k` into an `int`.
- Halving the biggest box greedily.
- Writing the "last true" update for a "first true" question.

Related problems in this chapter: `ration-packet-size` (the same ceiling count, with a different story and limit), `chapter-split-for-k-readers` (minimise the largest block, but blocks must be contiguous, so the check is a greedy walk) and `new-poles-shortest-gap` (adding poles into gaps is splitting gaps, and the count per gap is the same `(g - 1) / x`).

Interview follow-ups:

- **What if a split may make 3 boxes at once?** Each such split adds 2 boxes, so a box that must become `c` boxes needs `ceil((c - 1) / 2)` splits. The search is the same with a new count.
- **What if each box has its own cost per split?** Then the budget is in money, and the check is `sum of cost[i] · (a[i] - 1) / x ≤ budget`. Still monotone, still a binary search.
- **What if we must also print the final boxes?** Find `x`, then peel off `x` pieces at a time from each box. That is `O(n + total boxes)`.
- **Can a heap do it without binary search?** Yes: give each box a number of parts `p[i]`, start at 1, and `k` times add a part to the box whose `ceil(a[i] / p[i])` is largest. That is correct but O(k log n), and `k` can be `10^14`.
- **What if the splits can only cut a box into 2 equal halves (sizes differ by at most 1)?** Then the plan is fixed for each box and the reachable sizes are no longer every `x`. Ask, because this changes the problem.

**Revision card:** decision `(a[1] - 1) / x + ... + (a[n] - 1) / x <= k`; monotone because a bigger goal never needs more splits; "first true" on `1..max(a)` with `ans = max(a)` at the start; never `lo = 0`; 64-bit count with a cap at `k`; about 30 checks of O(n).

**When a choice is hard to plan step by step, fix the goal first: if a fixed goal makes the best plan obvious and a looser goal is never harder, binary search the goal.**
