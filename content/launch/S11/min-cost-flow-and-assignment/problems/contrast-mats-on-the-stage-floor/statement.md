A floor is a grid of `r` rows and `c` columns of tiles, and tile `(i, j)` has brightness `g[i][j]`. **Lay exactly `k` mats and find the largest total score.** If `k` mats cannot fit on the floor, the answer is `-1`.

- A mat covers two tiles that share a side.
- No tile can be under two mats.
- A mat scores the difference between the brightness of its two tiles, `|a - b|`.

Write the function `bestMats(r, c, k, g)` (in Python and C: `best_mats`) that returns this score.
