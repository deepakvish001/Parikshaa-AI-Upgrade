## Problem

**How many cups of each bottle make the grams that every order asks for?**

```text
Input   Output
1       2.00000000 0.00000000
2 2     0.00000000 2.00000000
2 0
0 4
4 0
0 8
```

The table is diagonal, so each salt comes from its own bottle and every order is one division.

## Understand The Problem

- Row `i` of `A` is a salt, column `j` is a bottle.
- Each order is one right-hand side of the same system `A x = b`.
- The answer can hold fractions of a cup.

> **Note:** the table stays the same for all orders, so it is worth handling them together.

## Coming Up With The Solution

### Example 1: two bottles that share salts

Take `A = [[3, 1], [1, 3]]` and the order `[5, 7]`. We need `3x + y = 5` and `x + 3y = 7`. From the first, `y = 5 - 3x`. Put it in the second: `x + 15 - 9x = 7`, so `x = 1` and `y = 2`. So pour 1 cup of bottle 1 and 2 cups of bottle 2.

**Why this example?** both bottles add to both salts, so dividing by the diagonal would give a wrong count.

### Brute force

Eliminate unknowns by hand for each order separately. It is correct, but it repeats the same work on `A` for all `k` orders and runs slowly in plain Python.

### Optimal

`np.linalg.solve(A, B)` solves the system for every column of `B` in one call. Our orders are rows, so we pass `B.T` and transpose the answer back. You could write `np.linalg.inv(A) @ B.T`, but `solve` does less work and loses less precision, so it is the better habit.

## Writing The Solution

Read the input, call `cups_needed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n³ + k · n²) and the extra space is O(n² + k · n).

Common mistake: forgetting the transposes, or writing the result into an integer array, which silently cuts the fractions.

**Do not build the inverse when all you want is the solution.**
