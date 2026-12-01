The old haveli of the Rathore family in Jodhpur has a flat stone roof. It is a grid of `r` rows and `c` columns of square tiles, and the tiles are not level: tile `(i, j)` stands `h[i][j]` units high. After years of repairs some tiles are low, some are high, and when the monsoon comes, puddles form all over the roof.

Dadaji wants to know how much water the roof can hold, so that he can plan new drains. Imagine that it rains for a very long time, until no more water can stay. Water follows these rules:

- Water on a tile can flow to a tile that shares a **side** with it (up, down, left or right). Tiles that only touch at a corner are **not** joined.
- Water can flow off the roof only over the **outer edge**: from a tile in the first or last row, or the first or last column.
- So water stands on a tile up to some level, and that level is the lowest height at which the water could still find a way off the roof. A tile at the edge never holds water.

**For each roof, print the total amount of water that stays on it, and the number of tiles that hold some water.** A tile at level `L` with height `h` holds `L − h` units of water when `L > h`.

There are `t` roofs (test cases). Write the function `trappedWater(h)` (in Python and C: `trapped_water`) that returns the two numbers for one roof. A roof can have `10^5` tiles, so filling the roof again and again until nothing changes is too slow. The total water can pass `2147483647`: use 64-bit integers.
