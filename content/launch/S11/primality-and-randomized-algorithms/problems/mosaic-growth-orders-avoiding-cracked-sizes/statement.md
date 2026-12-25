A tile maker grows a mosaic from `1` tile to exactly `N` tiles in steps. In one step the number of tiles is multiplied by a **prime** number. A size is the number of tiles after some step; the starting size `1` and the final size `N` are sizes too.

His moulds crack at some sizes. You get a list of these **cracked** sizes. The mosaic may never have a cracked size, not even at the start or at the end.

**Count the different ways to grow the mosaic, modulo `10^9 + 7`.** Two ways are different if the order of the multipliers is different. So for `N = 6`, "times 2, then times 3" and "times 3, then times 2" are two ways.

Write the function `countGrowths(N, cracked)` (in Python and C: `count_growths`).
