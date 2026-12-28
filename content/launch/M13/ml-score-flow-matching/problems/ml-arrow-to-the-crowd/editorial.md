## Problem

**For each point of a Gaussian cloud give the log density and the direction in which it grows fastest.**

```text
Input   Output
1       -3.387183 -1.000000 0.000000
2 2     -2.387183 0.000000 0.000000
1 2
2 1
1 2
3 3
1 2
```

The first point is (2, 1) away. Solving `[[2, 1], [1, 2]] v = (2, 1)` gives (1, 0), so the arrow is (-1, 0). The quadratic form is 2, and with the determinant 3 the log density is -3.387183.

## Understand The Problem

- The arrow is measured by the point, not by the centre, which would flip its sign.
- The normalising constant changes the log density but not the arrow.
- An arrow is long where the cloud is thin.

> **Note:** This arrow is called the score. It needs no normalising constant, which is why generative models learn it in place of the density.

## Coming Up With The Solution

### Example 1: a flat puddle of ink

Centre (0, 0), variances 4 and 1, no link, point (2, 2). The solution is (0.5, 2), so the arrow is (-0.5, -2). The quadratic form is 2 times 0.5 plus 2 times 2, that is 5.

**Why this example?** Both coordinates are equally far away, yet the arrow is four times stronger along the thin direction.

### Brute force

Run elimination again for each point. That costs a cube of `d` for every row, although the matrix never changes.

### Optimal

The log density is a constant minus half a quadratic form, and the gradient of that form with a symmetric matrix is twice the matrix times the distance. So the arrow is minus the solution of `cov v = x - mu`. Put all distances in as columns and solve once. Each row's distance times its solution, added up, is the quadratic form. In 60 dimensions with variance near 0.000001 the determinant is about ten to the minus 360, which a float stores as 0, so ask for its log directly.

## Writing The Solution

Read the input, call `crowd_arrows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d^3 + n d^2) and the extra space is O(n d + d^2).

Common mistake: Taking the log of a determinant that has already become 0 or infinity.

**Solve, do not invert, and keep determinants in logs from the start.**
