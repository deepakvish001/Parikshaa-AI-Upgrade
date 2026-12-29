**Give a way to cover with tiles every square except two diya squares, or say that there is none.** Any valid way is accepted.

- A floor has `r` rows and `c` columns of squares.
- The diyas are at row `r1`, column `c1` and at row `r2`, column `c2`.
- One tile covers exactly **two squares that share a side**.
- Tiles must not overlap, stick out, or cover a diya.

Write the function `layTiles(r, c, r1, c1, r2, c2)` (in Python and C: `lay_tiles`) that returns the drawing as `r` strings of length `c`.
