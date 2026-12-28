## Problem

**Give every method an error bar over its seeds, and judge each claimed win on the seeds both methods finished.**

```text
Input            Output
1                7300.000000 200.000000 496.867642
3 3 2 2          7200.000000 195.192213 484.923473
1 2              7350.000000 70.710678 635.300000
12.706 4.303     3 100.000000 24.843382 1
7100 7300 7500   2 50.000000 3176.500000 0
7000 7210 7390
7400 x 7300
0 1
2 0
```

The two methods each move by about 200 points from seed to seed, yet their difference moves only by 10. Its interval is 100 plus or minus 24.8.

## Understand The Problem

- The spread uses `n - 1`, and so does the table look-up.
- A missing table row means the next lower one, which gives a wider and more careful interval.
- A crashed run removes the whole pair, not just one number.

> **Note:** Overlapping bars of two methods do not say "no difference". They would only matter if the runs had nothing in common.

## Coming Up With The Solution

### Example 1: three seeds, one small steady lead

A has 40, 60, 80 and B has 38, 57, 79. The differences are 2, 3, 1 with mean 2 and sd 1. With T(2) = 4.303 the half-width is 4.303/1.732 = 2.48, so the interval from -0.48 to 4.48 still holds 0. Three seeds are too few here.

**Why this example?** It shows that a win on every seed can still be unproven.

### Brute force

Build each list and loop over it. That is right, just slow in plain Python for many claims.

### Optimal

Write one masked summary of rows: count, mean, sd, half. Call it on the scores, then on the row differences with the mask "both finished". Sums over a mask handle all claims at once, and rows with fewer than two numbers get -1 at the end.

## Writing The Solution

Read the input, call `check_wins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((m + c) s) and the extra space is O(c s).

Common mistake: Subtracting the two methods' own means. If a hard seed is missing for one of them, the gap is only luck.

**Same seeds make pairs, so test the difference and not the two bars.**
