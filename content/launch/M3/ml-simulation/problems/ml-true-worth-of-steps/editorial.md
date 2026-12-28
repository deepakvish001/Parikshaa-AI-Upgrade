## Problem

**Find the exact limit of n times the variance of an average along each plan, and the plan that needs the fewest days.**

```text
Input   Output
1       25.00000000 0.00000000 75.00000000
3 2     1.00000000 0.00000000 3.00000000
0 10    1
2 2
2 2
0 4
4 0
3 1
1 3
```

In plan 2 the notes of days `r` apart have covariance 25 · 0.5^r. So the limit is 25 + 2 · (12.5 + 6.25 + …) = 75, three times 25.

## Understand The Problem

- All plans have the same mean and the same `s²`; only the links between days differ.
- `c` below 1 means that the plan beats independent draws.
- The chances to go from area to area need not be the same both ways.

> **Note:** A plan that turns in a circle has covariances that never die out, but its limit still exists.

## Coming Up With The Solution

### Example 1: a lazy coin

Two areas, notes 0 and 2, and a switch with chance 0.25. Then g = (-1, 1) and P g = 0.5 g. The equation h - P h = g gives h = 2 g. The limit is the mean of g · (4 g - g) = 3, while s² = 1, so c = 3.

**Why this example?** The vector `h` can be guessed and checked at once.

### Brute force

Add covariances distance by distance. For a slow plan with 80 areas thousands of distances count, and for a circle the sum swings for ever.

### Optimal

If h - P h = g, the sum of g over n days telescopes: it is a sum of steps without correlation plus h at the start minus h at the end. The ends do not grow, so the limit is the variance of one such step, the π-weighted sum of h² - (P h)² = g (2h - g). The matrix I - P is singular; adding Π, whose rows are all π, repairs it and forces the π-mean of h to 0.

## Writing The Solution

Read the input, call `worth_of_days`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m k^3) and the extra space is O(m k^2).

Common mistake: Making the table symmetric first. That throws away the gain of moving in one direction.

**Solve one equation and the endless sum is done.**
