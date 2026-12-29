**Find the largest total value of path pieces that cut a field into rectangles.** The field has `n` rows and `m` columns of beds. Between two beds sharing a side you may build one **piece** of path, with a value that may be negative.

Built pieces cut the field into **plots**: beds you can reach side by side without crossing a piece. The field edge always closes them.

- Every plot is a full rectangle of beds.
- Every built piece has two different plots on its two sides.

Building nothing is allowed: one plot, total `0`.

Write `bestPaths(n, m, side, below)` (in Python and C: `best_paths`) that returns this total. `side[i][j]` is the value of the piece between beds `j` and `j + 1` of row `i`, `below[i][j]` between bed `j` of row `i` and of row `i + 1` (all from `0`).
