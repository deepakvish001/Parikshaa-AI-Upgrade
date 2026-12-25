A huge garden is a grid of plots. Plot `(x, y)` exists for every `0 ≤ x ≤ X` and `0 ≤ y ≤ Y`. It has exactly `C(x + y, x)` flowers, where `C(x + y, x)` is the number of ways to choose `x` things out of `x + y`.

For a prime `p`, the **depth** of a plot is the number of times its flowers can be shared into `p` equal groups again and again. In other words, it is the largest `d` such that `p^d` divides the number of flowers.

**Count the plots whose depth is exactly `e`. Print the count modulo `1000000007`.**

Write the function `countPlots(X, Y, p, e)` (in Python and C: `count_plots`) that returns this count.
