## Problem

**For each saved row show its cost, the best floor so far and their difference.**

```text
Input     Output
1         8.500000000 6.375000000 2.125000000
2 2 3 2   7.000000000 6.444444444 0.555555556
4 1       6.500000000 6.500000000 0.000000000
1 0
0 1
0 0
1 0
2 0
```

Row 1 has the miss (3, 1) with top 13 / 10 = 1.3, but column 1 allows only 2 / 3. The floor is 8.6667 - 2.2222 = 6.4444, and 7 - 6.4444 = 0.5556.

## Understand The Problem

- `s` may be larger than 1: a miss that is too small can be stretched.
- The running maximum starts with the first row.
- The difference is never negative, because every floor is below every cost.

> **Note:** Many solvers stop when this difference is small. A small change of the weights is no proof, but this number is.

## Coming Up With The Solution

### Example 1: one tank, one reading

y = 6, X = 2, lam = 4, w = 1. The miss is 4 and the cost is 8 + 4 = 12. The column product is 8, so s is at most 0.5. The top of the hill is 6 · 4 / 16 = 1.5, so s = 0.5 and z = 2. The floor is 12 - 2 = 10. The best cost is really 10, at w = 2.

**Why this example?** The floor can already be exact while the weights are still wrong.

### Brute force

Let each column cut the range of `s`, then halve the range about 200 times. In plain Python the products alone take 180 million steps on the largest table.

### Optimal

With `z = s * r` every column asks for `|s| * |x_j · r| <= lam`, so the strictest column gives the range. The floor is a hill in `s` with its top at `(y · r) / (r · r)`. A hill falls on both sides, so the best allowed `s` is the top, clipped to the range. All rows are done with two matrix products. A running maximum gives the best floor so far.

## Writing The Solution

Read the input, call `gap_log`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K · n · d) and the extra space is O(K · (n + d)).

Common mistake: Using the miss itself as `z`. It is allowed only near the best weights, and before that the floor is false.

**One allowed row proves a floor, and the cost minus the floor says how much is left to win.**
