## Problem

**Name each new plant with a spread matrix per species that is part own, part shared.**

```text
Input       Output
2           0 -1.262864
5 1 2 2 0   1 -2.397120
4           1 -1.724700
6
1
5
9
0 0 1 1 1
5
9
5 1 2 1 1
4
6
1
5
9
0 0 1 1 1
5
```

The centres agree, so only the spreads differ. At 5 the narrow species scores -1.26 against -1.90. At 9 it is four units away with a spread of 2, and the wide species wins.

## Understand The Problem

- The own matrix is divided by `n_k - 1`, the shared one by `n - K`.
- `blend` is the weight of the shared matrix.
- The printed score holds the log determinant and the log share, but no `2 pi` term.

> **Note:** With blend 1 all determinants are equal and the squared terms cancel, so the borders become straight. With blend 0 they are curves.

## Coming Up With The Solution

### Example 1: two species, one measurement

Species 0 has plants 0 and 2: mean 1, spread 2. Species 1 has 3 and 9: mean 6, spread 18. The shared spread is (2 + 18) / 2 = 10. With blend 0.5 they become 6 and 14: closer to each other, but still different.

**Why this example?** One division by `n - K` and one mix show all the parts of the formula.

### Brute force

Run an elimination for each new plant and each species. With 10,000 plants, 6 species and `d` near 40 that is far too much work in Python.

### Optimal

Compute each `C_k` once. Mix it with the shared matrix and take `slogdet`, which adds logs in place of multiplying numbers. Solve for all differences in one call, multiply by the differences entry by entry and add along each row. No `m` by `m` matrix is ever made.

## Writing The Solution

Read the input, call `name_plants`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d^2 + K · d^3 + m · K · d^2) and the extra space is O(K · d^2 + m · (K + d)).

Common mistake: Writing `np.log(np.linalg.det(S))`. With 40 measurements near 0.00001 the determinant is about 1e-400, which a float stores as 0.

**Blend the matrices, not the scores, and stay in logs.**
