## Problem

**Given `n` earnings `a[1..n]`, which may be negative, find the smallest `i` where the sum of `a[1..i-1]` equals the sum of `a[i+1..n]`. The value `a[i]` itself is on neither side, and an empty side sums to 0. Print `-1` if there is no such `i`.**

```
Input:
6
4 -1 2 -3 7 2

Output:
5
```

For plot 5, the west side is plots 1 to 4: `4 - 1 + 2 - 3 = 2`. The east side is plot 6: `2`. Both are 2. No smaller plot works, so the answer is 5.

## Understand The Problem

Let's not jump to code. This problem has 4 small rules, and each one is a place where a quick solution goes wrong. Let's read them one at a time.

For a chosen plot `i`, the land splits into 3 parts:

- **West:** plots 1 to `i - 1`. They go to the elder son.
- **Plot `i`:** it goes to the school. **It is on neither side.**
- **East:** plots `i + 1` to `n`. They go to the younger son.

The split is fair when `sum(west) = sum(east)`. Now the rules:

- **The middle plot is left out.** We do not compare "plots 1 to `i`" with "plots `i + 1` to `n`". This is important; it is the most common misreading.
- **An empty side sums to 0.** For `i = 1` the west side has no plots, and for `i = n` the east side has no plots. Their total is 0, not "undefined".
- **Earnings can be negative.** A plot with a loss lowers the total of its side. So a side's total can go down as it grows.
- **We want the smallest fair `i`.** Several plots can be fair, and we print the first one from the west. If none is fair, we print `-1`.

The shape of the solution:

```
read n and a -> for i = 1, 2, ..., n: if sum(a[1..i-1]) == sum(a[i+1..n]) then print i and stop -> else print -1
```

The question is how to get the 2 sums fast for every `i`.

> **Note:** When a statement says "the element at `i` belongs to neither side", write the 2 ranges with their exact ends before you code: west `1..i-1`, east `i+1..n`. Then check them on `i = 1` and `i = n`, where one range is empty.

### Questions about the input

- How many plots? **From 1 to 7 · 10^4.**
- How big is one earning? **From -10^9 to 10^9.** One value fits in an `int`.
- Can an earning be 0 or negative? **Yes, both.**
- How big can a side's total be? **Up to 7 · 10^4 · 10^9 = 7 · 10^13 in size.** An `int` holds only up to 2,147,483,647, about 2.1 · 10^9. Three plots of 10^9 already pass it. So the totals need **64 bits**: `long long` in C++, `long` in Java.

### Questions about the output

- What do we print? **1 integer:** the plot number from 1 to `n`, or `-1`.
- Is there always an answer? **No.** Then we print `-1`.
- If several plots are fair? **The smallest one.**
- With `n = 1`? **Both sides are empty, 0 = 0, so the answer is 1.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's try a few strips by hand.

**Example 1:** `4 -1 2 -3 7 2` → `5`.

**Why this example?** It has negative earnings, and the answer is late, at plot 5 of 6. Every plot before it has to be checked and rejected, so we see how much work a plain check does.

**Example 2:** `3 0 0 3` → `2`.

**Why this example?** Plot 2 and plot 3 are both fair. It tests that we print the first one, 2, and not the last one, 3.

**Example 3:** `1 2 3` → `-1`.

**Why this example?** No plot is fair, so the answer is `-1`. It also shows both empty sides: plot 1 compares 0 with 5, and plot 3 compares 3 with 0.

Let's start from index 0 and check Example 1 plot by plot. In code the array is 0-based, so plot `i` is `a[i - 1]`:

- Plot 1: west is empty, 0. East is `-1 + 2 - 3 + 7 + 2 = 7`. 0 ≠ 7.
- Plot 2: west is `4`. East is `2 - 3 + 7 + 2 = 8`. 4 ≠ 8.
- Plot 3: west is `4 - 1 = 3`. East is `-3 + 7 + 2 = 6`. 3 ≠ 6.
- Plot 4: west is `4 - 1 + 2 = 5`. East is `7 + 2 = 9`. 5 ≠ 9.
- Plot 5: west is `4 - 1 + 2 - 3 = 2`. East is `2`. 2 = 2. Fair, stop.

The answer is 5. Look at the west totals: 0, 4, 3, 5, 2. They go up and down, because of the negative earnings.

Observations:

- **The west side grows by 1 plot each step.** Going from plot `i` to plot `i + 1`, the west side gains plot `i`. So its total changes by exactly `a[i]`.
- **The east side loses 1 plot each step.** Going from plot `i` to plot `i + 1`, the east side loses plot `i + 1`.
- **Both sides are ranges.** West is a prefix, `1..i-1`, and east is a suffix, `i+1..n`. A suffix is "everything" minus a prefix.
- **We can stop at the first fair plot.** Nothing after it matters.

### Brute force

The plain way adds up both sides again for every plot.

```
for i from 1 to n:
    west = a[1] + ... + a[i - 1]
    east = a[i + 1] + ... + a[n]
    if west == east: print i and stop
print -1
```

It is correct: it checks every plot in order with the exact rule, and stops at the first fair one.

How much work is it? For each plot, the 2 sums together touch `n - 1` values. When no plot is fair, or the first fair plot is near the east end, it does this for all `n` plots: about `n · n = 7 · 10^4 · 7 · 10^4 = 4.9 · 10^9` additions. A C++ program needs several seconds for that, and the limit is 1 second. Our `brute.py` uses it to check the small tests.

**Complexity boxes.** The brute force is O(n^2). The better box is O(n): one pass, and O(1) work per plot. For that, each side's total must come from a table in O(1). That table is the prefix sum of the lesson.

> **Note:** "Sum of a range, for many ranges" is the signal for a prefix sum. Here the ranges are a prefix and a suffix for each `i`, so we need `n` range sums, and each should cost O(1).

### Optimal

Build the prefix sums once:

```
pre[0] = 0
pre[i] = pre[i - 1] + a[i]      (pre[i] = total of plots 1..i)
```

For Example 1:

```
i:       0   1   2   3   4   5   6
a[i]:        4  -1   2  -3   7   2
pre[i]:  0   4   3   5   2   9  11
```

Now each side is one lookup:

```
west(i) = pre[i - 1]            plots 1..i-1
east(i) = pre[n] - pre[i]       plots i+1..n
```

The east side is "all plots", `pre[n]`, minus "plots 1 to `i`", `pre[i]`. That removes plot `i` too, which is exactly right, because plot `i` goes to the school. This is the range sum `pre[r] - pre[l - 1]` of the lesson with `l = i + 1` and `r = n`.

Check the empty sides. For `i = 1`, `west = pre[0] = 0`. For `i = n`, `east = pre[n] - pre[n] = 0`. The slot `pre[0] = 0` and the formula give 0 with no special case.

Let's run Example 1 with the table:

- Plot 1: `pre[0] = 0` vs `pre[6] - pre[1] = 11 - 4 = 7`. No.
- Plot 2: `pre[1] = 4` vs `11 - 3 = 8`. No.
- Plot 3: `pre[2] = 3` vs `11 - 5 = 6`. No.
- Plot 4: `pre[3] = 5` vs `11 - 2 = 9`. No.
- Plot 5: `pre[4] = 2` vs `11 - 9 = 2`. Yes, print 5.

The same numbers as by hand, but each check is 1 subtraction instead of a loop.

And Example 2, `3 0 0 3`: `pre = 0 3 3 3 6`. Plot 1: 0 vs `6 - 3 = 3`. Plot 2: 3 vs `6 - 3 = 3`. Fair, so we print 2 and stop. We never reach plot 3, which is also fair, so the "first" rule is kept for free by stopping.

**A version without the array.** We only ever need `pre[i - 1]` and `pre[n]`. So keep a running `west` and the `total`: start with `west = 0`. For each plot, `east = total - west - a[i]`. Compare, then add `a[i]` to `west`. This uses O(1) extra space. Both versions are O(n), and the reference keeps the array because it is easier to see in the dry run.

**Why is it correct?** By the definition of `pre`, `pre[i - 1]` is exactly the total of plots `1..i-1`, and `pre[n] - pre[i]` is exactly the total of plots `i+1..n`, so each check is the fairness rule itself. We check `i = 1, 2, ..., n` in order and stop at the first that passes, so the printed plot is the smallest fair one. If none passes, every plot was checked, so `-1` is right.

Now the tempting wrong turns.

The first wrong turn counts plot `i` on one side: it compares `pre[i]` with `pre[n] - pre[i]`. That is "plots 1 to `i`" against "plots `i + 1` to `n`", a different question. **But this gives the wrong answer!** On Example 1, `2 · pre[i]` would have to equal `pre[6] = 11`, which is odd, so it prints `-1` instead of 5. On the strip `2 0 2`, the true answer is plot 2 (2 vs 2), but this version says plot 1, because `pre[1] = 2` equals `4 - 2 = 2`. The lesson: write both ranges with their ends, `1..i-1` and `i+1..n`, and map each to the table separately.

The second wrong turn keeps the totals in `int`. Small tests pass, because their totals are small. With 5 plots of 10^9, the west total is 5 · 10^9, which is more than 2,147,483,647. In C++, a signed `int` overflow is undefined behaviour. In Java it wraps around by 2^32 = 4,294,967,296: 5 · 10^9 becomes 5,000,000,000 − 4,294,967,296 = 705,032,704. So on the strip `10^9 10^9 10^9 10^9 10^9 7 705032704`, plot 7's check is fine, but plot 6 compares 5 · 10^9 with 705032704, and in `int` they look equal. The program prints 6, while the true answer is `-1`. The fix is a 64-bit type for `pre` and for both sides. A `long long` holds about 9.2 · 10^18, far above 7 · 10^13.

> **Note:** Before you pick `int`, multiply the largest value by the largest count: 10^9 · 7 · 10^4 = 7 · 10^13. If that passes about 2 · 10^9, use `long long` in C++ and `long` in Java for every sum, and also for the array that stores the sums.

The third wrong turn forgets to stop. It loops over all plots and writes `answer = i` at each fair one. At the end, `answer` holds the **last** fair plot. On Example 2 it prints 3 instead of 2. Either `break` at the first match, or write `answer = i` only while `answer` is still `-1`.

The fourth wrong turn is an early stop that looks clever: "the west side grows and the east side shrinks, so once west is bigger than east, no later plot can be fair". **That is true only when all earnings are positive.** In Example 1 the west total goes 0, 4, 3, 5, 2. At plot 4 it is 5 against 9, and then it drops to 2 at plot 5 because of the loss of 3. With negative values there is no order to use, so we must check every plot until the first fair one.

The last wrong turn is the brute force itself in C++ or Java. It is correct and passes all small tests, but on 7 · 10^4 plots with no fair plot it needs about 4.9 · 10^9 additions, and the judge stops it.

**C++: prefix sums in 64 bits.**

```cpp
vector<long long> pre(n + 1, 0);
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1] + a[i - 1];
}
int answer = -1;
for (int i = 1; i <= n; i++) {
    long long left = pre[i - 1];
    long long right = pre[n] - pre[i];
    if (left == right) {
        answer = i;
        break;
    }
}
```

`a` is a `vector<long long>`, so `pre[i - 1] + a[i - 1]` is done in 64 bits. If `a` were `vector<int>`, the addition would still be 64-bit here, because `pre[i - 1]` is a `long long` and C++ widens the other side. But it is safest to use `long long` for anything that takes part in a sum. The `break` makes the answer the first fair plot.

**Java: the same steps.**

```java
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1] + a[i - 1];
}
int answer = -1;
for (int i = 1; i <= n; i++) {
    long left = pre[i - 1];
    long right = pre[n] - pre[i];
    if (left == right) {
        answer = i;
        break;
    }
}
```

The values are read with `in.nextLong()` into a `long[]`. `answer` stays an `int`, because it is a plot number from 1 to `n`, or `-1`. Java compares 2 `long` values with `==` by value, so the check is exact.

**Python and JavaScript.** Python's integers have no limit, so the same code is correct without any type to choose. JavaScript stores numbers as 64-bit floating point, which holds every whole number exactly up to 2^53, about 9 · 10^15. Our totals stay below 7 · 10^13, so plain numbers are exact here. For larger totals you would switch to `BigInt`.

## Writing The Solution

The plan is 2 loops. Sanity checks before you submit:

- Does `pre` have `n + 1` slots, with `pre[0] = 0`?
- Is `pre` a 64-bit array, and are both sides 64-bit?
- Is the west side `pre[i - 1]` and the east side `pre[n] - pre[i]`, so plot `i` is on neither?
- Does `i` run from 1 to `n`, both included, so both empty sides are checked?
- Does the loop stop at the first fair plot?
- Is `-1` printed when no plot is fair?

[[code-tabs]]

The C++ and Java code match line by line: read the earnings, build `pre` in one pass, then walk the plots and stop at the first fair one. The C version builds `pre` while reading, with `scanf("%lld", ...)` into `long long`. The JavaScript version uses plain numbers, which are exact below 2^53.

## Testing / Reflection

Let's run the code on Example 1, `4 -1 2 -3 7 2`. First we see `pre` fill up, then each plot's check as 2 lookups, until plot 5 is fair.

[[visual:split-dry-run]]

`pre` ends as `0 4 3 5 2 9 11`. Plots 1 to 4 compare 0 with 7, 4 with 8, 3 with 6 and 5 with 9. Plot 5 compares 2 with 2, and the program prints 5 and stops.

**Time complexity:** O(n) to build `pre`, then at most `n` checks of O(1) each, so O(n) in all. For n = 7 · 10^4 that is about 1.4 · 10^5 steps, against 4.9 · 10^9 for the brute force.

**Space complexity:** O(n) for `pre`, or O(1) extra with the running-total version.

Interesting observations:

- **A suffix sum is a total minus a prefix sum.** We never need a second array for the east side.
- **`pre[0] = 0` and `pre[n] - pre[n] = 0` handle both empty sides** with no special case.
- **Negative values remove any order.** Sums of positive numbers only grow, which allows tricks like two pointers or an early stop. With losses in the data, every candidate must be checked.
- **The same pattern finds a "balance point" in many problems**: the middle of a seesaw, the day where earlier and later sales match, or the place to cut a string into 2 equal halves.

How we tested it:

- The brute force, adding up both sides for every plot, checked every small test.
- Strips with several fair plots catch printing the last one.
- Strips like `2 0 2` catch counting plot `i` on the west side.
- Totals that differ by exactly 2^32 catch `int` sums, which wrap to the same value.
- Strips that are fair only at plot 1 or only at plot `n` check both empty sides.
- Strips with losses check that there is no early stop.
- 7 · 10^4 plots with no fair plot, or a fair plot near the east end, catch the O(n^2) brute force.

Common mistakes:

- Comparing `pre[i]` with `pre[n] - pre[i]`, so plot `i` is counted on the west side.
- Using `int` for `pre` or for the 2 sides.
- Forgetting `break`, so the last fair plot is printed.
- Stopping early when the west side becomes bigger, which is wrong with negative values.
- Making `pre` only `n` slots long and reading `pre[-1]` for plot 1.

Related problems in this chapter: `rainfall-range-totals` (range sums with `pre[r] - pre[l - 1]`), `lowest-wallet-start` (a running prefix that can go negative) and `fair-removal-count` (prefix sums on both sides of a removed element, a harder cousin of this problem).

Interview follow-ups:

- **What if you need every fair plot, not just the first?** Drop the `break` and collect each fair `i`. It is still O(n).
- **What if the school's plot does belong to one side, the west?** Then compare `pre[i]` with `pre[n] - pre[i]`. That is the "first wrong turn" above, which is right for that other question. Read the statement twice.
- **What if earnings are all positive?** Then the west total only grows and the east total only shrinks, so there is at most one fair plot, and you can stop as soon as west is bigger than east. The same O(n), with an early exit.
- **What if the strip is given one plot at a time and you cannot store it?** Read it once to get the total, then read it again with a running west total. If it can be read only once, store the prefix sums, since the total is not known until the end.
- **What if instead of 2 sons there are 3, and the father gives 2 plots to the school?** Then you look for 2 cut points `i < j` with 3 equal parts, which is a step up: prefix sums plus counting, in O(n).

**Revision card:** `pre[0] = 0`, `pre[i] = pre[i - 1] + a[i]` in 64 bits; plot `i` is fair when `pre[i - 1] == pre[n] - pre[i]`; scan from 1 and stop at the first; O(n); never count `a[i]` on a side, never sum in `int`, never print the last match, and never stop early when values can be negative.

**Write each side as an exact range first; then a total and one prefix array turn every side into a single subtraction.**
