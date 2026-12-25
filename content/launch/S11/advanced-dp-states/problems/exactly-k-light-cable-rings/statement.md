The floor of a drama troupe's stage is a grid of `h` rows and `w` columns of tiles. A tile marked `#` holds a trapdoor, and a tile marked `.` is free.

The stage crew lays **light rings**. A ring is a closed cable that goes from tile to tile through shared sides and comes back to where it began, without using any tile twice. So a ring has at least 4 tiles.

**Count the ways to lay exactly `k` rings so that every free tile is on exactly one ring** and no ring touches a trapdoor tile. Two ways are different if the set of pairs of neighbouring tiles joined by cable is different. Print the count modulo `998244353`.

Write the function `countRings(h, w, k, floor)` (in Python and C: `count_rings`).
