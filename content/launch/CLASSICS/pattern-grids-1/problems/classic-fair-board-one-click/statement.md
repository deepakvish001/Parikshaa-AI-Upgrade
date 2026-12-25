At the Dussehra fair, a stall has a screen game. The board is a grid. Some cells hide a cracker (`*`), and every other cell is closed and safe (`.`). The player taps one closed cell (`r`, `c`).

The **neighbours** of a cell are the up to 8 cells touching it by a side or a corner. The board then changes like this:

- If the tapped cell has a cracker, write `X` on it. Nothing else changes.
- Otherwise the cell opens. It shows the number of crackers among its neighbours, `0` to `8`.
- When an opened cell shows `0`, all its neighbours open too, by the same rule. A cell that shows `1` or more does not open anything further.

**Return the board after the tap.** Cells that were never opened stay `.` or `*`.

Write the function `openCell(board, r, c)` (in Python and C: `open_cell`) that returns the board (in C it changes the board in place). Rows and columns are counted from `0`.
