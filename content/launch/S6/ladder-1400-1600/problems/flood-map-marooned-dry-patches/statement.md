**Find the number of marooned patches and the number of cells in the biggest marooned patch.**

- A map has `r` rows and `c` columns. `.` is dry ground and `#` is water.
- A **patch** is a largest group of dry cells connected through shared sides.
- A patch with a cell on the edge of the map can be reached from outside. Every other patch is **marooned**.

Write `maroonedPatches(grid)` (in Python and C: `marooned_patches`) that returns these two numbers.
