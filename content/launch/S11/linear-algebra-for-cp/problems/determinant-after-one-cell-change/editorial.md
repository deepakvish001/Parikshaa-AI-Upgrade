## Problem

**For each single cell change, find the determinant of the changed panel.**

```text
Input   Output
2 2     6 5
2 1
1 3
1 2 0
1 2 1
```

The determinant is `2·3 - 1·1 = 5`. Writing 0 over the upper right 1 gives `6 - 0 = 6`. Writing 1 there changes nothing.

## Understand The Problem

- Each change is applied to the original panel only.
- All arithmetic is modulo a prime.
- The panel itself may have determinant 0.

> **Note:** A change can turn a zero lock number into a non-zero one.

## Coming Up With The Solution

### Example 1: a panel with determinant zero

Take rows `1 2` and `2 4`, with determinant 0. The cofactor of the bottom right cell is 1, so writing 7 there gives `0 + (7 - 4) · 1 = 3`, which is `1·7 - 2·2`.

**Why this example?** The inverse does not exist here, yet the answer is not zero.

### Brute force

Apply each change and eliminate again. That is about `10^6` steps for each of 20000 changes.

### Optimal

Expanding along row `i` shows the determinant is linear in one cell, with slope the cofactor `C[i][j]`, which does not depend on that cell. So find all cofactors once. With a non-zero determinant Gauss-Jordan gives the inverse, and `C[i][j] = det · inv[j][i]`. With rank `n - 1` the cofactor matrix has rank one: it is a multiple of `y[i] · x[j]`, where `x` solves `a x = 0` and `y` solves `y a = 0`. Compute one cofactor with `x[j]` and `y[i]` non-zero directly to get the multiple. With rank `n - 2` or less every minor is 0.

## Writing The Solution

Read the input, call `changedDeterminants`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:determinant-after-one-cell-cha-run]]

The time complexity is O(n^3 + q) and the extra space is O(n^2).

Common mistake: answering 0 for every change of a singular panel, or swapping the indices of the inverse.

**One cell moves a determinant along a straight line whose slope is its cofactor.**
