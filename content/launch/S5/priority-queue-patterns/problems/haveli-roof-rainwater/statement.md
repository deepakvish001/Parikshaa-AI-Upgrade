A roof is a grid of `r` rows and `c` columns of tiles; tile `(i, j)` has height `h[i][j]`. It rains until no more water can stay.

- Water flows between tiles that share a **side**, not just a corner.
- It can leave the roof only over the **outer edge** (first or last row or column).
- So water on a tile stands up to the lowest level at which it could still find a way off. An edge tile never holds water.

A tile at water level `L` with height `h` holds `L − h` units when `L > h`. **For each roof, print the total water that stays, and the number of tiles that hold some water.**

There are `t` roofs. Write the function `trappedWater(h)` (in Python and C: `trapped_water`) that returns the two numbers for one roof. A roof can have `10^5` tiles, so refilling until nothing changes is too slow. The total can pass `2147483647`: use 64-bit integers.
