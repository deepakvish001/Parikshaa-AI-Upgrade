A terrace is a grid of `n` rows and `m` columns of tiles, each **free** (`.`) or **blocked** (`#`). A sheet must be a **rectangle** along the tile lines that covers **only free tiles**.

**Print the area of the largest such rectangle, in tiles** (`0` if every tile is blocked).

In this terrace the biggest sheet covers a 3 x 3 block: 9 tiles.

```text
..#..
.....
#...#
.....
```

Write a function `largestFreeRectangle(grid)` (in Python: `largest_free_rectangle`; in C, the helper `largest_in_histogram` that solves one row) that returns the area. Build the **column heights** row by row and solve each row as a **histogram with a stack**: trying rectangles one by one is far too slow for `4 · 10^5` tiles.
