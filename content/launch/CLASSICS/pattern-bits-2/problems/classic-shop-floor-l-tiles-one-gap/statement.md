**Cover every cell of a `side × side` board except one with L-shaped tiles, with no overlap and nothing outside the board.** Here `side = 2^k`, and the empty cell is at row `r`, column `c`.

Every tile has the shape of the letter **L** and covers exactly three cells: three of the four cells of some `2 × 2` square, turned any way. Number the tiles from `1` up and write on every cell the number of the tile that covers it. The empty cell gets `0`. A cover always exists; if there are several, print any one.

Write the function `paveFloor(k, r, c)` (in Python and C: `pave_floor`) that fills in the floor.
