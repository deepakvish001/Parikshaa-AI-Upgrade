**Find the largest number of bare tiles the wall can have after that, and the number of the poster to take down.** Write the function `removeOne(R, C, posters)` (in Python and C: `remove_one`) that returns both.

A wall has square tiles in `R` rows and `C` columns, with `k` posters on it. Poster `i` covers every tile in rows `r1` to `r2` and columns `c1` to `c2`, all included. Posters may overlap or hide one another. A tile is **bare** if no poster covers it.

**Exactly one** poster is taken down. Posters are numbered `1` to `k` in input order. If several give the same largest number, take the smallest poster number.
