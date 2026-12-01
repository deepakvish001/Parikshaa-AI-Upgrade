## Problem

**Given the results of `n` days, `r[1..n]` (a result can be positive, negative or 0), count the stretches of 1 or more days in a row whose total is strictly greater than 0.**

```
Input:
4
2 -3 1 2

Output:
5
```

There are 10 stretches of days in a row in 4 days. The good ones, with a total above 0, are: day 1 alone (2), days 1 to 4 (`2 - 3 + 1 + 2 = 2`), day 3 alone (1), days 3 to 4 (3) and day 4 alone (2). That makes 5. Days 1 to 3 total `2 - 3 + 1 = 0` and days 2 to 4 total `-3 + 1 + 2 = 0`. A total of 0 is not good, so they are not counted.

## Understand The Problem

Let's not jump to code. The whole problem rests on 1 word: **stretch**. Let's pin it down and count how many there are, because that count decides which solution is fast enough.

A stretch is a block of **days in a row**. In the language of this chapter it is a **subarray**: it has a first day `lo` and a last day `hi`, with `lo ≤ hi`, and it takes every day in between. It is not a **subsequence**, where you may skip days. Days 1 and 3 together (skipping day 2) are a subsequence, but not a stretch. And `lo = hi` is allowed: a single day is a stretch of length 1.

So a stretch is exactly a pair `(lo, hi)` with `1 ≤ lo ≤ hi ≤ n`. How many such pairs are there? Fix the first day `lo`. The last day can be `lo, lo + 1, ..., n`, which is `n - lo + 1` choices. Add this up over all first days:

```
lo = 1: n choices
lo = 2: n - 1 choices
...
lo = n: 1 choice
total = n + (n - 1) + ... + 1 = n(n + 1)/2
```

For `n = 4` that is `4 · 5 / 2 = 10`, the 10 stretches of the example. For `n = 5` it is 15. For `n = 4000`, the largest input here, it is `4000 · 4001 / 2 = 8002000`, about 8 · 10^6. Remember that number. It is both the largest possible answer and the number of stretches any solution must at least think about.

> **Note:** A list of `n` items has `n(n + 1)/2` subarrays (non-empty, items in a row), about `n^2 / 2`. It has `2^n - 1` non-empty subsequences. Counting the objects first tells you how fast you need to be: `n^2 / 2` is fine for a few thousand items, `2^n` is hopeless beyond about 25.

Now the details that decide the output:

- **Strictly greater than 0.** A stretch that only breaks even, total exactly 0, is not good. This is the classic place to type `>=` by mistake.
- **1-day stretches count.** A single good day is a good stretch by itself.
- **Stretches are told apart by their days,** not by their totals. Two different stretches with the same total are both counted.
- **The answer can be 0,** when no stretch is good (for example, every day lost money). That is a normal answer, not an error.

The shape of the solution, before we know it:

```
read r -> for every pair lo <= hi: total of days lo..hi -> count it if total > 0 -> print the count
```

### Questions about the input

- How many days? **From 1 to 4000.**
- How big is a result? **From -10^9 to 10^9.** Positive, negative and 0 are all allowed.
- How big can a total get? **Up to `4000 · 10^9 = 4 · 10^12` in size.** That needs a 64-bit type: `long long` in C++, `long` in Java. Even 3 days of 10^9 make 3 · 10^9, more than an `int` holds.

### Questions about the output

- How big can the answer be? **Up to 8002000**, when every stretch is good. That fits in an `int`, but it costs nothing to keep it in 64 bits too.
- Can the answer be 0? **Yes.**
- Is there a tie rule? **No.** We count, we do not choose. The only rule is the strict `> 0`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 4`, results `2 -3 1 2` → `5`.

**Why this example?** It has gains and a loss, 2 stretches that total exactly 0, and good stretches of length 1, 2 and 4. A program that counts `>= 0` prints 7. A program that forgets the 1-day stretches prints 2. One small example catches both.

**Example 2:** `n = 3`, results `-1 -2 -5` → `0`.

**Why this example?** Every day loses money, so every total is negative and nothing is good. It checks that 0 is printed calmly, and it checks that the count starts at 0.

**Example 3:** `n = 5`, results `1 1 1 1 1` → `15`.

**Why this example?** Every stretch is good, so the answer is the number of stretches itself, `5 · 6 / 2 = 15`. It is a direct check of the counting formula from the last section.

Let's start from index 0 on Example 1 and list every stretch by hand, grouped by the first day:

- `lo = 1`: days 1..1 = 2 (good), 1..2 = -1, 1..3 = 0, 1..4 = 2 (good). 2 good.
- `lo = 2`: days 2..2 = -3, 2..3 = -2, 2..4 = 0. 0 good.
- `lo = 3`: days 3..3 = 1 (good), 3..4 = 3 (good). 2 good.
- `lo = 4`: days 4..4 = 2 (good). 1 good.

Total `2 + 0 + 2 + 1 = 5`. We listed `4 + 3 + 2 + 1 = 10` stretches, as the formula said.

Observations:

- **We must look at every stretch.** Unlike a "find the best" problem, a count cannot skip any stretch that might be good, and here the answer can be as large as the number of stretches.
- **The total of a stretch is a range sum,** the sum of `r[lo..hi]`. The last chapter gave us a tool for exactly this.
- **Stretches with the same first day grow by 1 day at a time.** Days 1..3 is days 1..2 plus day 3. So their totals can also be built by a running sum.
- **The test is `> 0`,** and the 2 zero totals in Example 1 are there to make that matter.

### Brute force

The plain way: for every pair `(lo, hi)`, add the days from scratch.

```
count = 0
for lo = 1 to n:
    for hi = lo to n:
        total = 0
        for k = lo to hi:
            total = total + r[k]
        if total > 0: count = count + 1
print count
```

This is clearly correct: it visits every stretch exactly once and tests it with the strict rule.

How slow is it? The third loop runs `hi - lo + 1` times, the length of the stretch. Adding the lengths of all stretches gives about `n^3 / 6`. For `n = 4000` that is `4000^3 / 6 ≈ 1.07 · 10^10` additions. Fast C++ does maybe 3 · 10^9 simple steps in a second, so this needs about 3 to 4 seconds, and the limit is 1 second. Our largest tests use `n = 4000` exactly to make this triple loop time out. On small tests it is a perfect checker; it is our `brute.py`.

The wasted work is easy to see: the total of days 1..3 is computed, then thrown away, then days 1..4 adds days 1, 2 and 3 all over again.

### Optimal

We have `n(n + 1)/2 ≈ 8 · 10^6` stretches and we cannot skip any of them in this simple approach. So the goal is: **each stretch in O(1)**. That makes the whole thing about 8 · 10^6 steps, well under a second even in Python.

A **prefix sum** gives exactly that. Let

```
pre[0] = 0
pre[i] = pre[i - 1] + r[i]      // pre[i] = r[1] + r[2] + ... + r[i]
```

Then the days `lo` to `hi` total `pre[hi] - pre[lo - 1]`: `pre[hi]` adds days 1 to `hi`, and subtracting `pre[lo - 1]` takes away days 1 to `lo - 1`. What remains is days `lo` to `hi`.

For Example 1 the prefix sums are:

```
i:      0   1   2   3   4
pre[i]: 0   2  -1   0   2
```

Check 2 stretches. Days 3..4: `pre[4] - pre[2] = 2 - (-1) = 3`. Correct. Days 1..3: `pre[3] - pre[0] = 0 - 0 = 0`. Correct, and not good.

So the plan is 2 loops, one for `lo` and one for `hi`, and 1 subtraction inside. Inside the `lo` loop, `pre[lo - 1]` does not change, so we read it once into a variable `base`. A stretch is good exactly when `pre[hi] - base > 0`, that is, when `pre[hi] > pre[lo - 1]`.

That last form is worth a second look. **A stretch is good when the prefix sum at its end is bigger than the prefix sum just before its start.** The question "count the good stretches" turns into "count the pairs `a < b` of indices in `pre[0..n]` with `pre[a] < pre[b]`". Keep this picture in mind; the follow-ups use it.

Let's walk Example 1 with the prefix sums `0 2 -1 0 2`:

- `lo = 1`, `base = pre[0] = 0`. `pre[1..4] = 2, -1, 0, 2`. Above 0: 2 and 2. Count 2.
- `lo = 2`, `base = pre[1] = 2`. `pre[2..4] = -1, 0, 2`. Above 2: none. Count still 2.
- `lo = 3`, `base = pre[2] = -1`. `pre[3..4] = 0, 2`. Both above -1. Count 4.
- `lo = 4`, `base = pre[3] = 0`. `pre[4] = 2`, above 0. Count 5.

We print 5, the same as by hand. Notice what happened at `lo = 1`, `hi = 3`: `pre[3] = 0` is equal to `base = 0`, not above it, so the zero stretch was skipped. That is the strict rule at work.

**Why is it correct?** Every stretch is one pair `(lo, hi)` with `1 ≤ lo ≤ hi ≤ n`. The outer loop runs `lo` from 1 to `n`, the inner loop runs `hi` from `lo` to `n`, so each pair is visited exactly once, the 1-day ones (`hi = lo`) included. For each pair, `pre[hi] - pre[lo - 1]` is exactly its total, by the range sum rule, and we add 1 to the count exactly when that total is strictly positive. So the final count is the number of good stretches.

Now the tempting wrong turns.

The first is `>=` instead of `>`. "Not losing money" sounds like "good", and the 2 symbols look almost the same. On Example 1 the `>=` version also counts days 1..3 and days 2..4, and prints 7. **But this gives the wrong answer!** The statement says strictly greater than 0. The lesson: when a problem says "strictly", find the 1 comparison in your code that carries that word, and look at it twice.

The second is to think of a stretch as "a pair of days `lo < hi`". Pairs of different days are a common pattern, so a learner writes `for (hi = lo + 1; ...)`. That skips every 1-day stretch. On Example 1 it finds only days 1..4 and days 3..4, and prints 2. On Example 3 it prints 10 instead of 15, which is `n(n - 1)/2` instead of `n(n + 1)/2`. The lesson: a subarray of length 1 is still a subarray. If your count formula has `n - 1` where it should have `n + 1`, you dropped them.

The third is to keep `pre` in an `int`. With results near 10^9, `pre[3]` is already 3 · 10^9, and an `int` stops at about 2.1 · 10^9. It wraps to a negative number, and a stretch that made 3 · 10^9 rupees looks like a loss. The lesson: estimate the largest prefix sum (`n · 10^9 = 4 · 10^12`) before choosing the type.

> **Note:** "Counts every pair" and "counts every subarray" are different loops. Pairs `lo < hi` give `n(n - 1)/2`; subarrays `lo ≤ hi` give `n(n + 1)/2`. The difference is exactly the `n` subarrays of length 1. Test with `n = 1`: there is 1 subarray and 0 pairs.

**C++: prefix sums in `long long`, 2 loops.**

```cpp
vector<long long> pre(n + 1, 0);
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + r[i];
long long count = 0;
for (int lo = 1; lo <= n; lo++) {
    long long base = pre[lo - 1];
    for (int hi = lo; hi <= n; hi++) {
        if (pre[hi] - base > 0) count++;
    }
}
cout << count << "\n";
```

The array `pre` has `n + 1` boxes, from `pre[0]` to `pre[n]`. With `lo = 1`, `base` is `pre[0] = 0`, so the stretches that start on day 1 are just the prefix sums themselves.

**Java: the same with `long`.**

```java
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + r[i];
long count = 0;
for (int lo = 1; lo <= n; lo++) {
    long base = pre[lo - 1];
    for (int hi = lo; hi <= n; hi++) {
        if (pre[hi] - base > 0) count++;
    }
}
System.out.println(count);
```

A new `long[]` in Java is filled with 0, so `pre[0] = 0` needs no extra line. Store the results in a `long[]` too, so every addition happens in 64 bits.

There is a second O(n^2) way with no array at all: for each `lo`, keep a running total, and add `r[hi]` as `hi` moves right. Days `lo..hi` is days `lo..hi - 1` plus day `hi`. It does the same number of steps. The prefix sum version is the one this chapter builds on, and it gives the "compare 2 prefix sums" picture above for free.

## Writing The Solution

If the examples and the formula are clear, this part is short. Sanity checks first:

- Is `pre` 64-bit, with `n + 1` boxes and `pre[0] = 0`?
- Does `hi` start at `lo`, so the 1-day stretches are checked?
- Is the stretch total `pre[hi] - pre[lo - 1]`, with the `- 1` on the start?
- Is the comparison `> 0`, not `>= 0`?
- Does the count start at 0, and is it printed even when it stays 0?

[[code-tabs]]

All 5 programs build `pre` in 1 pass, then try every first day `lo`, read `pre[lo - 1]` once, and test every last day `hi` from `lo` to `n` with 1 subtraction. C++, Java and C use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so prefix sums of 4 · 10^12 are safe. Python integers never overflow; its 8 · 10^6 checks take about half a second, well inside the limit.

## Testing / Reflection

Let's run the code on Example 1 and watch each first day `lo` fix a `base`, and each good stretch add 1.

[[visual:good-stretch-dry-run]]

The prefix sums are `0 2 -1 0 2`. With `lo = 1` the good ends are `hi = 1` and `hi = 4`. With `lo = 2` the base is 2 and nothing is bigger. With `lo = 3` the base is -1 and both ends are bigger. With `lo = 4` the last day alone is good. The count ends at 5.

**Time complexity:** O(n^2). Building `pre` is `n` additions, and the 2 loops do `n(n + 1)/2` checks, about 8 · 10^6 for `n = 4000`. The brute force does about 10^10 additions at the same size.

**Space complexity:** O(n) for the prefix array. The running-total version needs only O(1) extra.

Interesting observations:

- **A list of `n` items has `n(n + 1)/2` subarrays.** That is the size of the search space, and here also the largest possible answer.
- **Prefix sums turn "a subarray" into "2 indices".** Any question about subarray totals becomes a question about pairs of prefix sums.
- **Good means `pre[hi] > pre[lo - 1]`.** A positive total is a prefix sum that went up.
- **Strict and non-strict are different problems.** Zero totals are common when results cancel, so the tests are full of them.
- **The `n` in the limits tells you the target.** `n ≤ 4000` allows O(n^2) but not O(n^3).

How we tested it:

- The brute force, adding every stretch from scratch, checked every small test.
- Tests with results only in -1..1, pairs like `x, -x`, and all zeros have many stretches that total exactly 0. They catch `>= 0`.
- Every test with a good single day catches a loop where `hi` starts at `lo + 1`; tests with `n = 1` catch it hardest.
- Tests with results of 10^9 push the prefix sums past 2^31 and catch an `int` prefix.
- Tests with `n = 4000` make the triple loop do about 10^10 additions.
- Tests where every day is positive give the largest answer, `n(n + 1)/2`.

Common mistakes:

- Counting `>= 0` instead of `> 0`.
- Starting `hi` at `lo + 1` and missing the 1-day stretches.
- Using `pre[hi] - pre[lo]` and losing day `lo` from the stretch.
- Keeping `pre` in an `int`.
- Adding each stretch from scratch with a third loop.
- Confusing a stretch with a subsequence and trying to count chosen days that are not in a row.

Related problems in this chapter: `cricket-best-spell` (the best total of a stretch, found in 1 pass), `pick-or-block-best` (the best stretch against the best subsequence, side by side), and `worst-loss-stretch` (the smallest total instead of the largest).

Interview follow-ups:

- **What if `n` is 2 · 10^5?** Then `n^2 / 2` is 2 · 10^10, too slow. Use the picture from above: count pairs `a < b` in `pre[0..n]` with `pre[a] < pre[b]`. Sort-and-merge (like counting inversions) or a Fenwick tree over the compressed prefix values does it in O(n log n).
- **What if "good" means a total of at least `t`?** Count pairs with `pre[b] - pre[a] ≥ t`, the same 2 loops with a different test, or the same O(n log n) idea.
- **What if we count stretches with a total of exactly 0?** Then a hash map of how often each prefix sum has appeared gives O(n): every earlier equal prefix sum is one zero stretch.
- **What if the results are all positive?** Then every stretch is good and the answer is simply `n(n + 1)/2`, no loops needed.
- **What if we want the number of good stretches of each length?** Keep 1 counter per length `hi - lo + 1` inside the same 2 loops.

**Revision card:** a list of `n` items has `n(n + 1)/2` subarrays; `pre[0] = 0`, `pre[i] = pre[i - 1] + r[i]`; total of `lo..hi` = `pre[hi] - pre[lo - 1]`; `hi` from `lo`; count on `> 0`; O(n^2), 64-bit.

**Count the objects before you loop over them: `n(n + 1)/2` subarrays at `n = 4000` is 8 · 10^6, so 1 subtraction each with prefix sums is fast, and a third loop is not.**
