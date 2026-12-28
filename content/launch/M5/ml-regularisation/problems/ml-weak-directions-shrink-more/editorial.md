## Problem

**For every penalty report the smallest share, the sum of the shares, the squared error and the squared size of the ridge weights.**

```text
Input   Output
1       0.500000000 1.400000000 8.360000000 7.240000000
3 2 2   0.250000000 1.000000000 15.250000000 3.250000000
3 0
0 1
0 0
6 4 2
1 3
```

The two columns are already directions, with strengths 3 and 1. With penalty 1 they keep 0.9 and 0.5, together 1.4 weights. The third row of `X` is zero, so its error 2 can never be removed.

## Understand The Problem

- There are `min(n, d)` directions, so with one row there is one share even with many columns.
- Twin columns give a direction of strength 0, whose share is 0 for every penalty.
- The error is a sum over the rows.

> **Note:** The effective number falls smoothly from the number of directions to 0. It is a fair way to say how free a model is, while the count of weights stays the same.

## Coming Up With The Solution

### Example 1: one long and one short direction

Take X with rows (2, 0) and (0, 1), y = (5, 5), penalty 4. The shares are 4 / 8 = 0.5 and 1 / 5 = 0.2, so 0.7 weights. The fits are 2.5 and 1, the error is 6.25 + 16 = 22.25, and the weights 1.25 and 1 have the squared size 2.5625.

**Why this example?** The short direction loses 80 percent and the long one 50 percent, under the same penalty.

### Brute force

Solve a new system for each penalty. With 10,000 penalties and 60 columns that is billions of steps.

### Optimal

Split `X` once as `U S V^T` and let `c = U^T y`. Direction `i` has weight `s_i c_i / (s_i^2 + lam)`, and turning by `V` keeps lengths, so the squared size is the sum of these squares. The error left inside is `lam / (s_i^2 + lam)` times `c_i`. What `U` does not reach, `|y|^2 - |c|^2`, is added for every penalty. With `lam` as a column, one table holds all rows.

## Writing The Solution

Read the input, call `shrink_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d min(n, d) + m min(n, d)) and the extra space is O(n d + m min(n, d)).

Common mistake: Forgetting the part of `y` outside all directions. The error then looks far too good when there are more rows than columns.

**Find the directions once, and each penalty is only a short sum.**
