For each of `t` mosaics with `N` tiles, **find a prime `p` and a number of levels `k ≥ 1` with `p^k = N`.** If no prime `p` and no `k ≥ 1` give `N`, answer `-1 -1`.

A mosaic starts as one tile, and at every level it has exactly `p` times as many tiles as before, where `p` is a **prime** number.

Write the function `mosaicLevel(N)` (in Python and C: `mosaic_level`).
