## Problem

**For each length scale work out the three terms of the log density of the readings, and choose the length scale with the largest total.**

```text
Input     Output
1         0.50000000
1 2 3 1   -0.50000000 -0.69314718 -0.91893853 -2.11208571
7         -0.50000000 -0.69314718 -0.91893853 -2.11208571
2
5 0.5
```

One reading has no neighbour, so both length scales give the matrix 4 and the same three terms. The tie goes to 0.5.

## Understand The Problem

- The first term rewards a covariance that expects readings like these.
- The second punishes a covariance that would allow almost any readings.
- The third depends only on `n`, so it never changes the choice.

> **Note:** The determinant for 400 readings with variances near 0.01 is far below the smallest float, although its logarithm is an ordinary number.

## Coming Up With The Solution

### Example 1: two readings

Take s = 1, v = 1 and two readings 1 and 1 at the same hour. C has 2 on the diagonal and 1 beside it, so its determinant is 3. The fit term is -(2/3)/2 = -0.3333, the penalty term -log(3)/2 = -0.5493, the constant -1.8379: total -2.7205.

**Why this example?** The matrix is small enough to invert by hand.

### Brute force

Use plain elimination for each length scale. That is right for ten readings, but 400 readings and 12 length scales take hundreds of millions of plain Python steps.

### Optimal

Factor C into a lower triangle L times its transpose. The determinant is the square of the product of L's diagonal, so half of its logarithm is the sum of the logarithms of that diagonal. Solving L z = y once gives the fit term, minus half of the sum of squares of z. Both come from one factor, with no determinant and no inverse.

## Writing The Solution

Read the input, call `pick_length`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(g n^3) and the extra space is O(n^2).

Common mistake: Calling det and then log. The code works on small tests and gives infinity on a month of readings.

**Work with the logarithm from the start, and let fit and penalty argue it out.**
