Repaint the connected patch of one tile with a new colour. In the floor grid, `grid[i][j]` is the colour number of the tile in row `i` and column `j`. You get a start tile (`row`, `col`) and a new colour `colour`.

The **patch** is the start tile and every tile that can be reached from it by steps up, down, left or right, **walking only on tiles of the start tile's old colour**. Tiles that touch only at a corner are not joined.

**Give every tile of this patch the new colour and return the grid.** All other tiles stay as they are. The new colour may be equal to the old one.

Write the function `repaint(grid, row, col, colour)` that returns the grid (in C it changes the grid in place). Rows and columns are counted from `0`.
