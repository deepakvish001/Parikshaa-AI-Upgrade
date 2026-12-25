A stage floor is a grid of `h` rows and `w` columns. A `.` is a free tile and a `#` is already broken. The tiles are coloured like a chess board: the tile in row `r`, column `c` is **dark** if `r + c` is even, and **light** if it is odd.

The stage crew covers the floor with mats. A mat covers two free tiles that share a side. Every free tile must be under exactly one mat.

Now the crew must cut a trapdoor into one free dark tile and fix a lamp on one free light tile. These two tiles get no mat.

**Count the pairs (dark tile, light tile) for which all other free tiles can still be covered with mats.** If the floor as it is now cannot be covered, print `-1`.

Write the function `goodSpots(h, w, floor)` (in Python and C: `good_spots`) that returns the count.
