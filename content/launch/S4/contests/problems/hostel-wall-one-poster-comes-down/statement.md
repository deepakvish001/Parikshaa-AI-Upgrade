A wall in the hostel lobby is made of square tiles, in `R` rows and `C` columns. Students have stuck `k` posters on it. Poster `i` covers every tile in rows `r1` to `r2` and columns `c1` to `c2`, all included. Posters may overlap, and one may hide another completely.

A tile is **bare** if no poster covers it. The warden will take down **exactly one** poster.

**Find the largest number of bare tiles the wall can have after that, and the number of the poster to take down.** Posters are numbered `1` to `k` in the order of the input. If several posters give the same largest number, take the smallest poster number.

Write the function `removeOne(R, C, posters)` (in Python and C: `remove_one`) that returns the number of bare tiles and the poster number.
