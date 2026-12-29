You get a grid of thread colours with `r` rows and `c` columns. Check that every diagonal has only one colour.

A **slant line** starts at any cell of the top row or the left column. It goes one step down and one step right again and again, until it leaves the grid.

The design is **striped** if every slant line has only one colour on it. Different slant lines may have the same colour.

**Say whether the design is striped.** The loom shows the design one row at a time, from the top.

Write the function `isStriped(r, c, grid)` (in Python and C: `is_striped`) that returns true or false. The program prints `YES` or `NO`.
