## Problem

**Repair a program that turns plain noise into days of rain with a wanted covariance between the towns.**

```text
Input      Output
1          12.000000 8.000000
2 2        8.000000 7.000000
10.0 6.0
4.0 2.0
2.0 5.0
1.0 0.5
-1.0 1.0
```

The weights are 2 for town 1, and 1 and 2 for town 2. On day 1 the noise (1, 0.5) gives 10 + 2 = 12 and 6 + 1 + 1 = 8.

## Understand The Problem

- `L[i, j]` is the weight of noise `j` in town `i`, and it is 0 for `j` after `i`.
- Each row of `Z` is a whole day, so the noise lies along the columns.
- A copied gauge adds no noise of its own.

> **Note:** Many other weights give the same covariance. The plan with town 1 first makes the answer the only one.

## Coming Up With The Solution

### Example 1: a wrong and a right day

Covariance rows (1, 1) and (1, 2), means 0. The weights are 1, then 1 and 1. The noise (1, 3) must give (1, 4). The starter gives (1 + 3, 3) = (4, 3): town 1 got the noise of town 2.

**Why this example?** One day with small numbers shows the fault better than a thousand days of statistics.

### Brute force

Explain the covariance noise by noise with plain loops: right, but slow for many days.

### Optimal

For a noise column $z$ the plan is $x = \mu + L z$. With days as rows both sides are transposed, so the product is $Z L^\top$ and not $Z L$. With $Z L$ the covariance becomes $L^\top L$: the same total variance, given to the wrong towns. While building $L$, `left[0]` is the variance not yet explained. When it is 0 the whole column is 0, and dividing by its root gives `nan`; skip that column.

## Writing The Solution

Read the input, call `paired_rain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d^3 + n d^2) and the extra space is O(d^2 + n d).

Common mistake: Adding a tiny number to the diagonal. A millionth of variance is a thousandth in the rain, and the two gauges of one roof no longer agree.

**Check a sampler with one hand-made day before you check its averages.**
