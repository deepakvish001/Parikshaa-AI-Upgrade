Meena weaves a cloth whose design is a grid of thread colours, with `r` rows and `c` columns. A **slant line** starts at any cell of the top row or the left column and goes one step down and one step right again and again, until it leaves the grid.

The design is **striped** if every slant line has only one colour on it. Different slant lines may have the same colour.

**Say whether the design is striped.** The loom shows the design one row at a time, from the top.

Write the function `isStriped(r, c, grid)` (in Python and C: `is_striped`) that returns true or false. The program prints `YES` or `NO`.
