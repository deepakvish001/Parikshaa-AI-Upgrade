Lata decorates a floor of `r` rows and `c` columns of squares for Diwali. Two squares already have a lit diya: row `r1`, column `c1` and row `r2`, column `c2`. All **other** squares must be covered with paper tiles. One tile covers exactly **two squares that share a side**. Tiles must not overlap, stick out, or cover a diya.

**Give a way to lay the tiles, or say that there is none.** Any valid way is accepted.

Write the function `layTiles(r, c, r1, c1, r2, c2)` (in Python and C: `lay_tiles`) that returns the drawing as `r` strings of length `c`.
