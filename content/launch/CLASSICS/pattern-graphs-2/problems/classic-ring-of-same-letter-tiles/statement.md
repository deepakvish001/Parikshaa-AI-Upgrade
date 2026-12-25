The reading room floor of a town library is a grid of `h` rows and `w` columns of square tiles. Each tile is painted with one lowercase letter.

A **ring** is a walk over tiles that:

- uses tiles of one letter only,
- moves each step to a tile that shares a side (up, down, left or right),
- visits at least `4` different tiles, none twice, and
- ends next to its first tile, so it can step back onto it and close.

**Decide whether the floor has a ring of any letter.**

Write the function `hasRing(grid)` (in Python and C: `has_ring`) that returns true or false.
