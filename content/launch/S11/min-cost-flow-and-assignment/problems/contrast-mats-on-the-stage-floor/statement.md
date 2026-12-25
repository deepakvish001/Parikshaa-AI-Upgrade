The stage floor is a grid of `r` rows and `c` columns of tiles. Tile `(i, j)` has brightness `g[i][j]`.

The stage crew has to lay **exactly `k`** mats. A mat covers two tiles that share a side. No tile can be under two mats.

The lighting designer likes contrast: a mat scores the difference between the brightness of its two tiles, `|a - b|`.

**Find the largest total score of the `k` mats.** If `k` mats cannot fit on the floor, the answer is `-1`.

Write the function `bestMats(r, c, k, g)` (in Python and C: `best_mats`) that returns this score.
