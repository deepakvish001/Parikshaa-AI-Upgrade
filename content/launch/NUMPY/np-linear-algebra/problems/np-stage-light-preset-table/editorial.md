## Problem

**How many of the saved presets are really new, and what is the determinant of the table?**

```text
Input   Output
2       2 6
2       1 0
2 1
0 3
2
1 2
2 4
```

In case 1 the two presets point in different directions. In case 2 one is a multiple of the other.

## Understand The Problem

- A row can be made from others through any mix of scaling and adding, not only by copying.
- The count is called the rank of the matrix.
- The determinant is 0 exactly when the count is below `n`.

> **Note:** the determinant alone cannot tell you how far below `n` the count is.

## Coming Up With The Solution

### Example 1: a preset made from two others

Take the rows `[1, 0, 2]`, `[0, 1, 1]` and `[2, 3, 7]`. The third is 2 times the first plus 3 times the second, since `2·2 + 3·1 = 7`. So the count is 2 and the determinant is 0, although no two rows are equal.

**Why this example?** looking for equal or doubled rows would miss this.

### Brute force

Row-reduce with exact fractions: each column that finds a pivot raises the count, and the determinant is the product of the pivots with a sign flip per swap. It works but you write it all yourself.

### Optimal

`np.linalg.matrix_rank` finds the count from the singular values, with a small tolerance for rounding. `np.linalg.det` works in floating point and can return `17.999999999` or `1e-15` where the truth is `18` or `0`, so round it with `np.rint` before turning it into an int.

## Writing The Solution

Read the input, call `preset_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n³) per case and the extra space is O(n²).

Common mistake: writing `int(np.linalg.det(M))`, which cuts towards zero and loses one.

**Floats from linear algebra must be rounded, never cut.**
