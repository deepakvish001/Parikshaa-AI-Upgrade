A tea field is a grid of `n` rows and `m` columns of beds. Between any two beds that share a side, Meera may build one **piece** of walking path. Each piece has a value: tourists pay for some views, and other pieces cost more than they earn, so a value can be negative.

The built pieces cut the field into **plots**: two beds are in the same plot when you can go from one to the other, side by side, without crossing a built piece. The edge of the field always closes the plots from outside. The plan must follow two rules.

- Every plot is a full rectangle of beds.
- Every built piece has two different plots on its two sides, so no path stops in the middle of a plot.

**Find the largest total value of the built pieces.** Building nothing is allowed: then the whole field is one plot and the total is `0`.

Write the function `bestPaths(n, m, side, below)` (in Python and C: `best_paths`) that returns this total. `side[i][j]` is the value of the piece between beds `j` and `j + 1` of row `i`, and `below[i][j]` is the value of the piece between bed `j` of row `i` and bed `j` of row `i + 1` (all from `0`).
