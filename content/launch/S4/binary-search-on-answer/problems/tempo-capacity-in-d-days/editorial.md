## Problem

**Given `n` bundles with weights `w[1..n]` in a fixed line order and `d` days, find the smallest tempo capacity `C` such that, loading from the front of the line in order with 1 trip per day, every bundle is delivered within `d` days.**

```
Input:
7 3
6 2 9 4 3 8 5

Output:
16
```

With `C = 16`, day 1 carries `6 + 2 = 8` (adding the 9 would make 17), day 2 carries `9 + 4 + 3 = 16`, and day 3 carries `8 + 5 = 13`. That is 3 days. With `C = 15`, the days are `6 + 2`, `9 + 4`, `3 + 8` and `5`: 4 days, 1 too many. So 16 is the answer.

## Understand The Problem

Let's not jump to code. Let's first understand **what happens on 1 day for 1 fixed capacity**.

The line order cannot change. So every day takes a **block of bundles that are next to each other** in the line: day 1 takes bundles 1 to some `j`, day 2 takes `j + 1` to some `k`, and so on. The trips cut the line into `d` or fewer consecutive groups, and every group must weigh at most `C`.

How does Sanjay load on 1 day? The statement says he loads "as long as the total stays within `C`": he keeps adding the next bundle while it fits, and leaves only when it does not. So for a fixed `C`, the days are fully decided. We can count them with 1 pass:

```
days = 1, load = 0
for each bundle x in line order:
    if load + x > C: days = days + 1, load = x     // tempo leaves, x waits for a new day
    else:            load = load + x
```

Is this greedy loading also the **best** way to use a tempo of capacity `C`? Yes, and this matters for the answer. Leaving a bundle behind when it still fits can never help: the next day would just start further back in the line. Taking as much as fits each day reaches at least as far as any other plan after every day, so it uses the fewest days. So "can capacity `C` finish in `d` days?" is answered exactly by this count.

Look at a tiny case. Take Example 1 and `C = 16`. The greedy takes `6 2` on day 1. Suppose some plan takes only `6` on day 1 and leaves the 2 behind. Then day 2 must start with `2`, and after `2 + 9 + 4 = 15` the 3 does not fit, so day 2 ends 1 bundle earlier than in the greedy plan, and day 3 must carry `3 8 5 = 16`, exactly full. Still 3 days, and no room was won. Taking less never saves a day; it only makes the next day start further back. That is why the check does not need to try different plans: 1 greedy pass is enough.

Now the details that decide the output:

- **The heaviest bundle must fit.** A bundle cannot be split, so `C ≥ max(w)`. A tempo smaller than that can never carry that bundle.
- **1 day can carry everything.** With `C = sum(w)` the first trip takes the whole line. So an answer always exists, and it is between `max(w)` and `sum(w)`.
- **Fewer than `d` days is fine.** "Within `d` days" means at most `d`.
- **`d` may be larger than `n`.** Then the spare days are simply not used.

The shape of the solution, before we know it:

```
for a capacity C: count the days greedily -> compare with d -> find the smallest C that passes
```

### Questions about the input

- How many bundles? **From 1 to 5 · 10^4.**
- How heavy? **From 1 to 10^4 kilos each.**
- How many days? **From 1 to 10^5, possibly more than `n`.**
- How big can the total get? **5 · 10^4 · 10^4 = 5 · 10^8,** which fits in a 32-bit `int` (the limit is about 2.1 · 10^9). So in this problem `int` is safe; in `chapter-split-for-k-readers` it will not be.

### Questions about the output

- Is there always an answer? **Yes,** `sum(w)` always works.
- What is the smallest possible answer? **`max(w)`,** for example when `d ≥ n`.
- Can several outputs be right? **No.** We print the smallest working capacity.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 7, d = 3`, weights `6 2 9 4 3 8 5` → `16`.

**Why this example?** The answer is strictly between `max(w) = 9` and `sum(w) = 37`, and capacity 15 fails by just 1 day. It shows the greedy loading: on day 1 the 9 does not fit after `6 + 2`, so it waits.

**Example 2:** `n = 4, d = 1`, weights `5 1 7 2` → `15`.

**Why this example?** With 1 day the only plan is 1 trip with everything, so the answer is `sum(w)`, the very top of the range. A search with `hi` below `sum(w)` misses it.

**Example 3:** `n = 4, d = 6`, weights `3 10 2 4` → `10`.

**Why this example?** There are more days than bundles, so days are not the problem. The heaviest bundle is: the answer is `max(w)`, the very bottom of the range. A search that starts below `max(w)` without checking that each bundle fits gets this wrong.

Let's count the days by hand on Example 1 for a few capacities, starting from the heaviest bundle:

| `C` | trips | days |
|---|---|---|
| 9 | 6 2, 9, 4 3, 8, 5 | 5 |
| 12 | 6 2, 9, 4 3, 8, 5 | 5 |
| 13 | 6 2, 9 4, 3 8, 5 | 4 |
| 15 | 6 2, 9 4, 3 8, 5 | 4 |
| 16 | 6 2, 9 4 3, 8 5 | **3** |
| 19 | 6 2 9, 4 3 8, 5 | 3 |
| 23 | 6 2 9 4, 3 8 5 | 2 |
| 37 | all 7 bundles | 1 |

The number of days only goes down (or stays) as `C` grows. So the question "at most 3 days?" has answers **no, no, no, no, yes, yes, yes, yes**. Once a capacity works, every bigger one works.

Observations:

- **Every day is a consecutive block,** because the order is fixed.
- **For a fixed `C`, greedy loading gives the fewest days.**
- **Days never go up when `C` goes up.**
- **The answer lies in `max(w)..sum(w)`,** and both ends can be the answer (Examples 3 and 2).

### Brute force

The plain way tries every capacity from the bottom:

```
C = max(w)
while days(C) > d:
    C = C + 1
print C
```

It is clearly correct: it returns the first capacity that works. It always stops, at `sum(w)` at the latest.

How slow is it? The answer can be as large as `sum(w)`, up to 5 · 10^8 (when `d = 1`). Every capacity costs a pass of `n = 5 · 10^4` bundles. That is up to `5 · 10^8 · 5 · 10^4 = 2.5 · 10^13` steps: hours, not seconds. It is our `brute.py`, used only on small tests.

### Optimal

Instead of "what is the smallest capacity?", ask the **decision question**: **"Can a tempo of capacity `C` deliver everything within `d` days?"** We answer it with the greedy count: `days(C) ≤ d`.

**Why is the answer monotone?** Suppose capacity `C` works in at most `d` days. Look at the plan that capacity `C + 1` makes. On day 1, the bigger tempo takes at least the same bundles as the smaller one, because everything that fit in `C` also fits in `C + 1`. Now suppose after some day the bigger tempo is at least as far along the line as the smaller one. The next day it starts at the same place or further, and a block that fits in `C` also fits in `C + 1`, so it again reaches at least as far. So after every day, the bigger tempo is never behind. It therefore finishes the line in at most as many days: `days(C + 1) ≤ days(C) ≤ d`. In plain words: **a bigger tempo never needs an extra day.** And if `C` fails, every smaller capacity fails too.

So for `C` from `max(w)` to `sum(w)`, the answers are `false, ..., false, true, ..., true`, and we want the **first true**.

**Choosing `lo` and `hi`.** `lo = max(w)`, because any smaller tempo cannot carry the heaviest bundle at all; and `max(w)` itself may be the answer (Example 3). `hi = sum(w)`, because that tempo takes everything on day 1, so it surely works; and it may be the answer (Example 2). We start `ans = hi`, a value we know works.

There is a second reason for `lo = max(w)`. Our greedy count assumes every bundle fits on an empty tempo. If we tried `C < max(w)`, the line `load = x` would put an oversized bundle on the tempo and the count would come out too small. Starting at `max(w)` keeps the check honest without any extra test inside it.

With the chapter's template:

```
lo = max(w), hi = sum(w), ans = sum(w)
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if days(mid) <= d:      // mid works: remember it, try smaller
        ans = mid
        hi = mid - 1
    else:                   // mid is too small: the answer is bigger
        lo = mid + 1
print ans
```

Let's walk Example 1 from the start, `lo = 9, hi = 37`:

- `mid = 9 + (37 - 9) / 2 = 23`. Trips `6 2 9 4`, `3 8 5`: 2 days ≤ 3. Works: `ans = 23`, `hi = 22`.
- `mid = 9 + (22 - 9) / 2 = 15`. Trips `6 2`, `9 4`, `3 8`, `5`: 4 days > 3. Too small: `lo = 16`.
- `mid = 16 + (22 - 16) / 2 = 19`. Trips `6 2 9`, `4 3 8`, `5`: 3 days. Works: `ans = 19`, `hi = 18`.
- `mid = 16 + (18 - 16) / 2 = 17`. Trips `6 2 9`, `4 3 8`, `5`: 3 days. Works: `ans = 17`, `hi = 16`.
- `mid = 16`. Trips `6 2`, `9 4 3`, `8 5`: 3 days. Works: `ans = 16`, `hi = 15`.
- `lo = 16 > hi = 15`: stop. Print 16.

5 checks for a range of 29 capacities. For a range of 5 · 10^8, about 29 checks are enough.

**Why is it correct?** At every moment, all capacities below `lo` are known to fail, all above `hi` are known to work, and `ans` is the smallest working one seen. When the loop stops, `lo = hi + 1`: nothing is unknown, and the first working capacity is `lo`, which is the last value stored in `ans`.

Now the tempting wrong turns.

The first one is the lower end. Many people write `lo = 1` out of habit, "the smallest capacity is 1". With the greedy count unchanged, capacity 4 on Example 3 gives the trips `3`, `10`, `2`, `4`: 4 days ≤ 6, so 4 "works". **But this gives the wrong answer!** A 4-kilo tempo cannot carry a 10-kilo bundle. The count put the 10 on the tempo anyway with `load = x`. The lesson: **the range must start where the check is valid.** Either start at `max(w)`, or make the check return "no" when a bundle is heavier than `C`.

The second wrong turn is counting days from 0. It feels natural to "add a day every time the tempo leaves". But the last trip never triggers that line, because no bundle comes after it. Starting at 0 counts 1 day too few, so too small a capacity seems to work. Start at 1: the first trip is a day too.

The third wrong turn is `hi = sum(w) - 1`, with the thought "1 trip with everything is the extreme case, the answer must be smaller". With `d = 1`, the extreme case is the only case. Ask the same question as always: **can `hi` be the answer?** Here yes.

> **Note:** A check that is correct only inside the range is fine, as long as the range never leaves it. Here the greedy count is right only for `C ≥ max(w)`. That is exactly why `lo = max(w)`: the bound and the check were designed together.

**C++: the greedy count and the first-true search.**

```cpp
int daysAt(const vector<int>& w, int cap) {
    int days = 1, load = 0;
    for (int x : w) {
        if (load + x > cap) {
            days++;
            load = x;
        } else {
            load += x;
        }
    }
    return days;
}

int lo = heaviest, hi = total;
int ans = hi;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (daysAt(w, mid) <= d) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
cout << ans << "\n";
```

**Java: the same.**

```java
static int daysAt(int[] w, int cap) {
    int days = 1, load = 0;
    for (int x : w) {
        if (load + x > cap) {
            days++;
            load = x;
        } else {
            load += x;
        }
    }
    return days;
}

int lo = heaviest, hi = total;
int ans = hi;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (daysAt(w, mid) <= d) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
System.out.println(ans);
```

`heaviest` and `total` are found while reading. `load + x` is at most `C + 10^4`, below 5.1 · 10^8, so `int` is enough everywhere here.

## Writing The Solution

Sanity checks first:

- Do you find `max(w)` and `sum(w)` while reading?
- Does the day count start at 1?
- Does a new day start when `load + x > C` (strictly greater), with `load = x`?
- Is the range `lo = max(w)`, `hi = sum(w)`, with `ans` starting at `sum(w)`?
- On "works", `ans = mid` and `hi = mid - 1`; on "too small", `lo = mid + 1`?

[[code-tabs]]

All 5 programs read the weights, take `lo = max(w)` and `hi = sum(w)`, and binary search the first capacity whose greedy day count is at most `d`. The check is 1 pass over the bundles. Totals stay below 5 · 10^8, so 32-bit integers are enough in C, C++ and Java, and JavaScript numbers are exact. Java reads with the `In` reader.

## Testing / Reflection

Let's run the code on Example 1 and watch the range close.

[[visual:tempo-capacity-dry-run]]

Capacities 23, 19 and 17 work, so `hi` keeps dropping. 15 fails, so `lo` jumps to 16. 16 works, and the range is empty: the answer is 16.

**Time complexity:** O(n · log(sum(w))), which is **log(range) × the cost of 1 check**. The range `sum(w) - max(w)` is below 5 · 10^8, so about 29 checks, each 1 pass of `n ≤ 5 · 10^4` bundles: about 1.5 · 10^6 steps.

**Space complexity:** O(n) for the weights.

Interesting observations:

- **The check is a greedy.** For a fixed capacity, "load as much as fits" is the best plan, so the check is exact.
- **Monotone by "staying ahead".** A bigger tempo is never behind after any day, so it never needs more days.
- **Both ends of the range are real answers.** `max(w)` when days are plenty, `sum(w)` when `d = 1`.
- **The bound protects the check.** Starting at `max(w)` means the check never meets a bundle that does not fit.
- **This is "minimise the maximum".** We are making the heaviest day as light as possible. The same search appears in `chapter-split-for-k-readers`.

How we tested it:

- The brute force, trying every capacity, checked every small test.
- Tests with `d = 1` make the answer `sum(w)` and catch `hi = sum(w) - 1`.
- Tests with `d ≥ n`, or with 1 very heavy bundle, make the answer `max(w)` and catch `lo = 1`.
- Every test catches a day count that starts at 0, which makes each capacity look 1 day faster.
- Tests with many bundles and heavy bundles scattered in a light line, with `d` close to `n`, stress both ends.
- Tests with `n = 5 · 10^4` check the speed.

Common mistakes:

- Starting at `lo = 1` without checking that each bundle fits.
- Counting days from 0.
- Using `load + x >= C` instead of `>`: a trip that exactly fills the tempo is allowed.
- Setting `hi` to `sum(w) - 1`, or to something like `sum(w) / d`, which may be too small.
- Sorting the bundles: the order is fixed, so sorting changes the problem.

Related problems in this chapter: `mango-eating-speed-for-guests` (the same first-true search, with a rounded-up count as the check), `chapter-split-for-k-readers` (the same split, with pages up to 10^9, 64-bit sums, and the split itself printed) and `ration-packet-size` (a count check with a "no answer" case).

Interview follow-ups:

- **What if you must use exactly `d` days, each with at least 1 bundle?** With `d ≤ n`, the answer does not change: a plan with fewer days can be split further, because every single bundle fits. `chapter-split-for-k-readers` makes you print such a split.
- **What if the order did not matter?** Then it becomes a packing problem, much harder; the greedy check above is no longer exact.
- **What if there were 2 tempos per day?** Each day would carry 2 blocks; the check counts trips and allows `2 · d`.
- **What if the weights could be 10^9?** Then `sum(w)` passes 2^31: use 64-bit `lo`, `hi`, `load` and `total`.
- **Can you avoid the binary search?** Not in a simple way for general weights; but the search is only about 29 checks, so it is cheap.

**Revision card:** decision question "can capacity `C` finish in `d` days?"; greedy count, days from 1, new day when `load + x > C`; monotone because a bigger tempo never falls behind; `lo = max(w)`, `hi = sum(w)`; first true; O(n · log(sum w)).

**When a greedy can answer "does `x` work?" and a bigger `x` never hurts, the smallest `x` is a binary search away: pick bounds that keep the greedy honest.**
