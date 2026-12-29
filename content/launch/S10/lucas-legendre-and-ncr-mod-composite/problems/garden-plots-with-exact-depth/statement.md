Count the grid plots whose number of flowers is divisible by `p^e` but by no higher power of `p`.

Plot `(x, y)` exists for every `0 ≤ x ≤ X` and `0 ≤ y ≤ Y`. It has exactly `C(x + y, x)` flowers, the number of ways to choose `x` things out of `x + y`.

For a prime `p`, the **depth** of a plot is the largest `d` such that `p^d` divides its number of flowers.

**Return the number of plots with depth exactly `e`, modulo `1000000007`.**

Write the function `countPlots(X, Y, p, e)` (in Python and C: `count_plots`).
