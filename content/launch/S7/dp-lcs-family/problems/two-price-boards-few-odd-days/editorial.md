## Problem

**Find the longest pair of equal stretches of days that differ on at most k days.**

```text
Input   Output
1       4
udsud
uusuu
```

With k = 1, the stretches udsu and uusu differ only on the second day, so 4 works. All 5 days differ twice, so the answer is 4.

## Understand The Problem

- Both stretches have the same length and run without a break.
- Their start days can differ.
- `k` counts the days where the two letters are not equal.

> **Note:** An exact match table is not enough, because a few differences are allowed.

## Coming Up With The Solution

### Example 1: one odd day in the middle

Take `dduu` and `dsuu` with k = 1. Same start: day 1 matches, day 2 differs, days 3 and 4 match. One difference in four days, so the answer is 4. With k = 0 the best is only the two days `uu`.

**Why this example?** It shows how one allowed difference joins two short matches into one long stretch.

### Brute force

From every pair of start days walk forward while the differences stay within k. With 1500 days and long stretches this is about a billion steps.

### Optimal

Fix the shift, which is the difference between the start days. Now day `i + t` of the first market meets day `j + t` of the second. On this one line we want the longest window with at most `k` differences. Move the right end one step at a time and count differences. While the count is above `k`, move the left end and take differences out. Each shift costs its own length, so all shifts cost about `n · m`.

## Writing The Solution

Read the input, call `almostSame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-price-boards-few-odd-days-run]]

The time complexity is O(n · m) and the extra space is O(1).

Common mistake: looking only at the same start day, or resetting the count at each difference.

**Fix the shift, then it is a window problem on one line.**
