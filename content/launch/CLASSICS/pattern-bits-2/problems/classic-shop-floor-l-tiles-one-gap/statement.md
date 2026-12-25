Gurpreet is paving the floor of her farm shop. The floor is a square of `side × side` cells, where `side = 2^k`. A water tap stands in the cell at row `r`, column `c`, so that one cell stays without paving.

Every paver has the shape of the letter **L** and covers exactly three cells: three of the four cells of some `2 × 2` square, turned any way.

**Cover every other cell with pavers, with no overlap and nothing outside the floor.** Number the pavers from `1` up and write on every cell the number of the paver that covers it. The tap's cell gets `0`. A cover always exists; if there are several, print any one.

Write the function `paveFloor(k, r, c)` (in Python and C: `pave_floor`) that fills in the floor.
