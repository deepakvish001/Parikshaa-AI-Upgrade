The pickup yard of a station is a grid with `r` rows and `c` columns. Every cell holds one waiting cab, written as its number. The yard is made of **ring lanes**: ring `0` is the outer border of the grid, ring `1` is the border of what is left inside, and so on.

When the signal turns green, every ring moves its cabs `k` cells along the ring:

- rings `0, 2, 4, ...` move **clockwise** (on the top side, to the right),
- rings `1, 3, 5, ...` move **anticlockwise**.

The innermost part can be a **single row or a single column**. That strip is a dead end, not a lane, so its cabs **do not move**.

**Print the yard after the move.**

Write the function `turnLanes(yard, k)` (in Python and C: `turn_lanes`) that changes the grid and returns it (C and C++ may change it in place).
