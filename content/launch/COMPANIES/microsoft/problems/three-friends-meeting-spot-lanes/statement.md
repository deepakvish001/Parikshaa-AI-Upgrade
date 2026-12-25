Three friends `A`, `B` and `C` are standing in an old market drawn as a grid of `R` rows and `C` columns. They want to meet in one cell. Each cell is one of these:

- `.` an open road,
- `#` a shop, nobody can enter it,
- `-` a narrow lane,
- `A`, `B`, `C` the cell where that friend starts (an open road).

A step goes from a cell to a side neighbour (up, down, left or right). Friend `A` can take up to `speed[0]` steps in a minute, `B` up to `speed[1]` and `C` up to `speed[2]`. A friend whose speed is `1` walks, and may use narrow lanes. A friend whose speed is **2 or more** rides a cycle and **can never enter a `-` cell**. Friends may pass through each other and wait.

A friend needing `d` steps arrives after `ceil(d / speed)` minutes. The meeting happens when the last of the three arrives.

**Find the meeting cell with the smallest meeting time.** If several cells tie, take the one with the smallest total number of steps of the three friends; if still tied, the smallest row, then the smallest column. Rows and columns are numbered from 1. If no cell can be reached by all three, answer `-1`.

Write the function `meetSpot(grid, speed)` (in Python and C: `meet_spot`).
