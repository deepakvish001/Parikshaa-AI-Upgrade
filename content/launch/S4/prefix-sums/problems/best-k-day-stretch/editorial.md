## Problem

**Given the profits of `n` days, `p[1..n]` (some can be negative), and a length `k`, find the largest total of `k` days in a row, and the day that stretch starts on. On a tie, print the earliest start day.**

```
Input:
7 3
-1 4 -2 3 6 -5 2

Output:
7 3
```

There are 5 stretches of 3 days: days 1 to 3, 2 to 4, 3 to 5, 4 to 6 and 5 to 7. Their totals are 1, 5, 7, 4 and 3. The largest is days 3 to 5: `-2 + 3 + 6 = 7`. So we print the total 7 and the start day 3.

## Understand The Problem

Let's not jump to code. Let's first pin down what a "stretch" is and how many there are.

A stretch is **exactly `k` days in a row**. If it starts on day `s`, it covers `s, s + 1, ..., s + k - 1`. Its last day is `s + k - 1`, and that day must exist, so `s + k - 1 ≤ n`, that is `s ≤ n - k + 1`. So the start days are **`1, 2, ..., n - k + 1`**, and there are **`n - k + 1` stretches**. With `n = 7` and `k = 3` that is 5, as in the example.

Count it again on a tiny case, because this is where off-by-one errors are born. With `n = 4` and `k = 4` there is 1 stretch, the whole list: `4 - 4 + 1 = 1`. With `k = 1` there are `n` stretches, 1 per day. Both ends of the formula check out.

Now the details that decide the output:

- **Profits can be negative.** On a bad month, every stretch can lose money. Then the answer is a negative total, the least bad one. It is never "0" by default.
- **Ties go to the earliest start.** If 2 stretches have the same largest total, the one that starts first wins.
- **Days are numbered from 1.** The start day we print is 1-based, even if our array is 0-based inside the code.
- **We print 2 numbers:** the total, then the start day.

The shape of the solution, before we know it:

```
read p -> for every start s: total of days s..s+k-1 -> keep the largest (earliest on ties) -> print total and s
```

> **Note:** Before coding, count the objects you will loop over on 2 tiny cases, here the stretches for `k = 1` and `k = n`. If your formula gives `n` and 1, your loop bounds are probably right. If not, you found the bug before writing it.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How long is a stretch? **From 1 to `n`.** `k = n` is allowed, and then there is exactly 1 stretch.
- How big is a profit? **From -10^9 to 10^9.** Negative, zero and positive are all allowed.
- How big can a total get? **Up to `k · 10^9 = 2 · 10^14` in size.** That needs a 64-bit type: `long long` in C++, `long` in Java. Even 3 days of 10^9 make 3 · 10^9, which is more than an `int` holds.

### Questions about the output

- Is there always an answer? **Yes.** Since `k ≤ n`, at least 1 stretch exists.
- Can the answer be negative? **Yes,** when every stretch loses money.
- Can several outputs be right? **No.** The tie rule fixes the start day.

Short questions, but each one changes the code: the 64-bit type, the starting value of the best, the loop bounds and the comparison.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 7, k = 3`, profits `-1 4 -2 3 6 -5 2` → `7 3`.

**Why this example?** It mixes gains and losses, the best stretch is in the middle, and it is small enough to do in your head. It has 5 stretches, enough to see a pattern.

**Example 2:** `n = 5, k = 2`, profits `-8 -3 -6 -2 -9` → `-8 3`.

**Why this example?** Every day loses money. The stretches total -11, -9, -8 and -11. The answer is -8, a negative number. A solution that starts its best at 0 prints `0 1` here, a total that no stretch has.

**Example 3:** `n = 6, k = 2`, profits `3 1 2 2 0 4` → `4 1`.

**Why this example?** 3 stretches tie at 4: days 1 to 2, 3 to 4, and 5 to 6. The rule says the earliest wins, so the start is 1. It also checks the last stretch, days 5 to 6, which a loop with a wrong bound never reaches.

Let's start from index 0 on Example 1 and add each stretch by hand:

- `s = 1`: days 1 to 3, `-1 + 4 + (-2) = 1`.
- `s = 2`: days 2 to 4, `4 + (-2) + 3 = 5`.
- `s = 3`: days 3 to 5, `-2 + 3 + 6 = 7`.
- `s = 4`: days 4 to 6, `3 + 6 + (-5) = 4`.
- `s = 5`: days 5 to 7, `6 + (-5) + 2 = 3`.

The largest is 7, at `s = 3`. That is the brute force in words: try every start, add `k` days, keep the best.

Observations:

- **There are `n - k + 1` stretches,** and we must look at all of them, because the best one can be anywhere.
- **The total of a stretch is a range sum:** the sum of `p[s..s + k - 1]`. This chapter has a tool for exactly that.
- **2 neighbouring stretches share `k - 1` days.** Days 1 to 3 and 2 to 4 share days 2 and 3. Adding them again is wasted work.
- **The best must start from a real stretch,** not from 0, because every total can be negative.

### Brute force

The plain way adds each stretch from scratch.

```
best = total of days 1..k, start = 1
for s = 2 to n - k + 1:
    total = 0
    for j = s to s + k - 1:
        total = total + p[j]
    if total > best: best = total, start = s
print best, start
```

This is clearly correct: it checks every stretch, and it uses `>` so a later stretch with an equal total does not replace an earlier one.

How slow is it? It does `n - k + 1` stretches of `k` additions each, so `(n - k + 1) · k` additions. That product depends on `k`. For `k = 1` it is `n`, tiny. For `k = n` it is also `n`, 1 stretch of `n` days. The worst is in between, at about `k = n / 2`: then it is about `(n / 2) · (n / 2) = n^2 / 4`. For `n = 2 · 10^5` that is **10^10 additions**. Even fast C++ needs several seconds for that, and the limit is 1 second. Our tests use exactly this case, `k` about `n / 2`, so the brute force really fails there. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** When the cost is a product like `(n - k + 1) · k`, do not test only `k = 1` and `k = n`. The product is largest in the middle. A slow solution that looks fine at both ends can still time out at `k = n / 2`.

### Optimal

The waste is that we add the same days again and again. A **prefix sum** removes it. Let

```
pre[0] = 0
pre[i] = pre[i - 1] + p[i]      // pre[i] = p[1] + p[2] + ... + p[i]
```

Then the sum of the days `l` to `r` is `pre[r] - pre[l - 1]`: `pre[r]` adds days 1 to `r`, and subtracting `pre[l - 1]` removes days 1 to `l - 1`. What is left is days `l` to `r`.

For a stretch, `l = s` and `r = s + k - 1`. So:

```
total(s) = pre[s + k - 1] - pre[s - 1]
```

1 subtraction per stretch, after 1 pass to build `pre`.

Let's check the indices on a case we know. Days 3 to 5 in Example 1: `s = 3`, `k = 3`, so `pre[5] - pre[2]`. `pre[5]` is days 1 to 5, `pre[2]` is days 1 and 2. The difference is days 3, 4 and 5. Correct. A common slip is `pre[s + k] - pre[s]`, which is days `s + 1` to `s + k`: the same length, but shifted by 1 day. The test "is the first day of the stretch inside?" catches it: `pre[s - 1]` stops just before day `s`, so day `s` stays in.

Let's walk Example 1. The profits are `-1 4 -2 3 6 -5 2`, so the prefix sums are:

```
i:      0   1   2   3   4   5   6   7
pre[i]: 0  -1   3   1   4  10   5   7
```

- `s = 1`: `pre[3] - pre[0] = 1 - 0 = 1`. Best so far: 1, start 1.
- `s = 2`: `pre[4] - pre[1] = 4 - (-1) = 5`. Larger, so best 5, start 2.
- `s = 3`: `pre[5] - pre[2] = 10 - 3 = 7`. Larger, so best 7, start 3.
- `s = 4`: `pre[6] - pre[3] = 5 - 1 = 4`. Not larger.
- `s = 5`: `pre[7] - pre[4] = 7 - 4 = 3`. Not larger.

We print `7 3`. The totals 1, 5, 7, 4, 3 are the same as by hand, which is a good self-check of the formula.

Example 3 shows the tie rule at work. The prefix sums of `3 1 2 2 0 4` are `0 3 4 6 8 8 12`. The stretches are `pre[2] - pre[0] = 4`, `pre[3] - pre[1] = 3`, `pre[4] - pre[2] = 4`, `pre[5] - pre[3] = 2` and `pre[6] - pre[4] = 4`. The first 4 becomes the best. The later 4s are not **larger**, only equal, so they do not replace it. We print `4 1`.

**Why is it correct?** For every `s` from 1 to `n - k + 1`, `pre[s + k - 1] - pre[s - 1]` is exactly the sum of days `s` to `s + k - 1`, by the range sum rule. The loop visits every valid `s` once. `best` always holds the largest total seen so far, and because it is replaced only when a total is strictly larger, `start` is the earliest start with that total. After the last `s`, that is the answer.

Now the tempting wrong turns.

The first is to start with `best = 0`. Many "find the maximum" loops start at 0, and here it seems natural: "a profit of 0 is the least we can have". On Example 1 it still prints `7 3`. **But this gives the wrong answer!** On Example 2 no stretch reaches 0, so `best` never changes, and the program prints `0 1`. No stretch totals 0. The lesson: the starting value of a maximum must be a value that really exists, like the first stretch, or a value below every possible total. 0 is neither when profits can be negative.

The second wrong turn is the loop bound. In 0-based code the stretches start at `0, 1, ..., n - k`. Writing `for (s = 0; s < n - k; s++)` stops 1 too early and never tries the stretch that ends on the last day. On `1 1 1 1 9` with `k = 2`, the best is the last stretch, days 4 and 5, with 10. The short loop prints 2 instead. And with `k = n`, the loop `s < 0` never runs at all, so the program prints whatever `best` started as. The fix is `s <= n - k` in 0-based code, or `s <= n - k + 1` in 1-based code. Check it with `k = n`: there must be exactly 1 stretch.

> **Note:** For a window of length `k` in `n` items, the last start is `n - k` (0-based) or `n - k + 1` (1-based). Say it out loud with `k = n`: the only start is the first item. If your loop skips it, the bound is off by 1.

The third wrong turn is `>=` instead of `>`. It looks harmless, since both find the largest total. But `>=` lets a later stretch with an equal total take over, so on Example 3 it prints `4 5`. The statement asks for the earliest. When a problem has a tie rule, the comparison operator is part of the answer.

There is also another O(n) way: a **sliding window**. Keep the total of the current stretch; to move from `s` to `s + 1`, add day `s + k` and subtract day `s`. It needs no array, only 1 running total, and it gives the same answers. The prefix sum version is what this chapter teaches, and it has an advantage: once `pre` is built, you can ask for the total of any stretch, of any length, in O(1). The sliding window only moves forward with 1 fixed `k`.

**C++: prefix sums in `long long`, 1-based days.**

```cpp
vector<long long> pre(n + 1, 0);
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + p[i];
long long best = pre[k] - pre[0];
int start = 1;
for (int s = 2; s <= n - k + 1; s++) {
    long long total = pre[s + k - 1] - pre[s - 1];
    if (total > best) { best = total; start = s; }
}
cout << best << " " << start << "\n";
```

The array `pre` has `n + 1` boxes, from `pre[0]` to `pre[n]`, so `pre[s + k - 1]` with `s = n - k + 1` is `pre[n]`, the last box. Nothing goes out of range.

**Java: the same with `long`.**

```java
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + p[i];
long best = pre[k] - pre[0];
int start = 1;
for (int s = 2; s <= n - k + 1; s++) {
    long total = pre[s + k - 1] - pre[s - 1];
    if (total > best) { best = total; start = s; }
}
System.out.println(best + " " + start);
```

A new `long[]` in Java is filled with 0, so `pre[0] = 0` needs no extra line. Read the profits with `in.nextLong()`, or at least store them in a `long[]`, so that the additions happen in 64 bits.

## Writing The Solution

If the example and the formula are clear, this part is short. Sanity checks first:

- Is `pre` 64-bit, with `n + 1` boxes and `pre[0] = 0`?
- Is the stretch total `pre[s + k - 1] - pre[s - 1]`, and does it include day `s`?
- Does the loop reach `s = n - k + 1`, the stretch that ends on day `n`?
- Does `best` start at the first stretch, not at 0?
- Is the comparison `>`, so ties keep the earliest start?
- Is the printed start 1-based?

[[code-tabs]]

All 5 programs build `pre` in 1 pass, take the first stretch as the best, then try every other start with 1 subtraction and replace the best only on a strictly larger total. C++, Java and C use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so totals of 2 · 10^14 are safe. Java reads the input with the `In` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch each stretch become 1 subtraction.

[[visual:stretch-dry-run]]

The prefix sums are `0 -1 3 1 4 10 5 7`. The first stretch gives 1, the second 5, the third 7, and the last 2 give 4 and 3. The best stays 7, starting on day 3.

**Time complexity:** O(n). Building `pre` is 1 pass of `n` additions, and the loop does `n - k + 1` subtractions. For `n = 2 · 10^5` that is about 4 · 10^5 steps, against 10^10 for the brute force at `k = n / 2`.

**Space complexity:** O(n) for the prefix array. The sliding window version needs only O(1).

Interesting observations:

- **A fixed-length window is a range sum.** `pre[s + k - 1] - pre[s - 1]` turns k additions into 1 subtraction.
- **The brute force is slowest in the middle.** `(n - k + 1) · k` peaks near `k = n / 2`, so that is where tests must push.
- **The start value of a maximum must be real.** With negative values, 0 is a fake total.
- **The tie rule lives in the operator.** `>` keeps the first, `>=` keeps the last.
- **`k = n` is the bound test.** If there is not exactly 1 stretch, the loop is wrong.

How we tested it:

- The brute force, adding every stretch, checked every small test.
- Tests where every day loses money catch `best = 0`.
- Tests where the last stretch is the only best one, and tests with `k = n`, catch a loop that stops 1 too early.
- Tests where all days are 0, or a short block repeats, have many ties and catch `>=`.
- Tests with `n = 2 · 10^5` and `k` about `n / 2` make the brute force do about 10^10 additions.
- Tests with `k · 10^9` above 2^31 catch a 32-bit total.

Common mistakes:

- Starting the best at 0.
- Using `pre[s + k] - pre[s]` in 1-based code, which shifts the stretch by 1 day.
- Stopping the loop at `n - k` in 1-based code, or at `n - k - 1` in 0-based code.
- Using `>=` and printing the latest start on a tie.
- Printing a 0-based start day.
- Keeping `pre` in an `int`.

Related problems in this chapter: `rainfall-range-totals` (the plain range sum `pre[r] - pre[l - 1]` for many queries), `average-target-check` (the same windows, compared with a target average), and `circular-track-sums` (windows that wrap around from the end to the start).

Interview follow-ups:

- **What if `k` changes from question to question?** Build `pre` once. Each `k` then takes O(n) to scan its `n - k + 1` stretches, and any single stretch takes O(1).
- **What if the stretch may be any length of at least `k`?** For a fixed end `r`, the best start is the one with the smallest `pre[l - 1]` among `l - 1 ≤ r - k`. Keep a running minimum of `pre` as `r` moves, and the whole problem is still O(n).
- **What if the shop's days form a circle, so a stretch may wrap from the last day to day 1?** Append the list to itself, or use `pre[n]` to add the wrapped part. That is `circular-track-sums`.
- **What if you want the best average over at least `k` days?** That needs a binary search on the answer, combined with the prefix-minimum idea above, which comes later in the course.
- **What if memory is tight?** Use the sliding window: 1 running total, add the new day, subtract the day that leaves.

**Revision card:** `pre[0] = 0`, `pre[i] = pre[i - 1] + p[i]`; stretch `s..s + k - 1` = `pre[s + k - 1] - pre[s - 1]`; `s` from 1 to `n - k + 1`; best starts at the first stretch; replace only on `>`; O(n), 64-bit.

**Every fixed-length window is a range sum in disguise: build the prefix sums once, check the bounds with `k = 1` and `k = n`, and let the operator carry the tie rule.**
