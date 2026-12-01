In May, the girls of Kaveri hostel dry papads on the terrace. The terrace is a grid of `n` rows and `m` columns of square tiles. A tile is either **free** (`.`) or **blocked** (`#`): a water tank, a pipe, a broken tile.

The warden wants to spread one big cotton sheet for the papads. The sheet must be a **rectangle** whose sides follow the tile lines, and it may cover **only free tiles**.

For example, on the terrace below the biggest sheet covers the 3 x 3 block of free tiles in the middle rows and columns: 9 tiles.

```text
..#..
.....
#...#
.....
```

**Print the area of the largest such rectangle, as a number of tiles.** If every tile is blocked, print `0`.

Write a function `largestFreeRectangle(grid)` (in Python: `largest_free_rectangle`; in C, the helper `largest_in_histogram` that solves one row) that returns the area. Build the **column heights** row by row and solve each row as a **histogram with a stack**: trying rectangles one by one is far too slow on a terrace of `4 · 10^5` tiles.
