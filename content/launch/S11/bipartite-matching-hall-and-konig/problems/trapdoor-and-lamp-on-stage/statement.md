A floor is a grid of `h` rows and `w` columns. A `.` is a free tile and a `#` is broken. The tiles are coloured like a chess board: the tile in row `r`, column `c` is **dark** if `r + c` is even, and **light** if it is odd.

The floor is covered with mats. A mat covers two free tiles that share a side. Every free tile must be under exactly one mat.

Now one free dark tile gets a trapdoor and one free light tile gets a lamp. These two tiles get no mat.

**Count the pairs (dark tile, light tile) for which all other free tiles can still be covered with mats.** If the floor as it is now cannot be covered, print `-1`.

Write the function `goodSpots(h, w, floor)` (in Python and C: `good_spots`) that returns the count.
