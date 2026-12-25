A tile maker grows a mosaic in levels. It starts as one tile. He picks a **prime** number `p` as the growth factor. At every new level the mosaic has exactly `p` times as many tiles as before. So after `k` levels it has `p^k` tiles.

You find a finished mosaic and count `N` tiles. **Find the growth factor `p` and the number of levels `k ≥ 1` with `p^k = N`.** If no prime `p` and no `k ≥ 1` give `N`, the mosaic was not made this way: answer `-1 -1`.

Write the function `mosaicLevel(N)` (in Python and C: `mosaic_level`). You get `t` mosaics to check.
