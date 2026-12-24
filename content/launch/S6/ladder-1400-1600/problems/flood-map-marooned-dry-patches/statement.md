After the river overflows, the district office gets a survey map of `r` rows and `c` columns. `.` is dry ground and `#` is flood water. People can walk between two dry cells that share a side. A **patch** is a largest group of dry cells connected this way.

A patch that has a cell on the edge of the map can be reached from outside. Every other patch is **marooned** and needs a boat.

**Find the number of marooned patches and the number of cells in the biggest marooned patch.**

Write the function `maroonedPatches(grid)` (in Python and C: `marooned_patches`) that returns these two numbers.
