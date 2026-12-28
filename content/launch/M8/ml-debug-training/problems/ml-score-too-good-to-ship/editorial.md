## Problem

**Repair a cross-validation so that it reports the error the whole recipe would have on hostels nobody has seen.**

```text
Input         Output
1             4.66666667
6 1 2 1 3
0 0 0 1 1 1
1 2
2 4
3 6
4 7
5 9
6 11
```

Each half is guessed from the other half, with a slope of 1 in place of 2. The six errors 3, 2, 1, 1, 2, 3 have the mean square 28 / 6.

## Understand The Problem

- The folds may have different sizes; the mean runs over rows, not over folds.
- An unseen row is scaled with the numbers of the known rows.

> **Note:** The scaling leaks a little, the choice of columns leaks a lot, because it looks at the answers themselves.

## Coming Up With The Solution

### Example 1: a lucky column

Take 200 random columns and 20 rows. By chance some column follows all 20 amounts well. Picked with all rows, it also fits the hidden ones, so the check is happy. Picked from 16 rows, it fits those 16 and fails on the other 4, just as it will fail outside.

**Why this example?** No column has any real use here, so an honest check must not be happy.

### Brute force

The same recipe with plain sums and elimination for each fold. The work is similar, but each step is slow in plain Python.

### Optimal

Write down which rows each number was made from. The fit uses the known rows, but the means, spreads and correlations were made before the loop from all rows. Move them in: for each fold, scale with the known rows, pick with the known rows, fit, and only then touch the unseen ones.

## Writing The Solution

Read the input, call `cv_error`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k · n · d + k · keep^3) and the extra space is O(n · d).

Common mistake: Moving the choice of columns and leaving the scaling outside, because it "does not look at `y`". The guesses still change with the unseen rows.

**Whatever learns from data is part of the model and must be learnt anew in each fold.**
