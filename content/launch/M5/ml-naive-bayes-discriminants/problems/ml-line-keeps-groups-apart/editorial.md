## Problem

**Find the one direction on which labelled groups are furthest apart compared with their own width.**

```text
Input     Output
1         0.996130 0.087894
4 2 2 1   4.529412
0 0       0.175788 2.431729
0 4
2 3
2 7
0 0 1 1
```

The means differ by (2, 3), but A is 1 along the first number and 17 along the second. The best direction is (2/1, 3/17), scaled to length 1.

## Understand The Problem

- `B` weighs each group by its number of rows.
- `J` does not change when `w` is scaled or flipped, so length and sign need a rule.
- The ridge is part of `A` in the printed ratio too.

> **Note:** With two groups `B` has one direction only, and the answer is simply `A^-1 (mean1 - mean0)`. With more groups no such short formula exists.

## Coming Up With The Solution

### Example 1: diagonal matrices

Take A = diag(4, 1) and B = diag(8, 3). Along the axes J is 2 and 3. L is diag(2, 1), and the changed matrix is diag(8/4, 3/1) = diag(2, 3). Its top eigenvector is the second axis. B alone would have picked the first.

**Why this example?** It shows that the direction with the largest distance between groups need not be the best one.

### Brute force

Multiply by `A^-1 B` again and again from every axis. It gets there, but slowly when two directions are nearly as good.

### Optimal

Put `u = L^T w` with `A = L L^T`. Then `J = u^T M u / u^T u` with `M = L^-1 B L^-T`. This `M` is symmetric, so `eigh` is allowed, and the last eigenvector is best. Solve `L^T w = u`, scale to length 1 and fix the sign.

## Writing The Solution

Read the input, call `best_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d^2 + d^3) and the extra space is O(n · d).

Common mistake: Giving `inv(A) @ B` to `eigh`. The matrix is not symmetric, `eigh` reads one half of it, and you get a wrong line with no warning.

**Change the space until the groups are round, find the longest direction, and come back.**
