Three friends `A`, `B` and `C` stand on a grid of `R` rows and `C` columns and want to meet in one cell. **Find the meeting cell with the smallest meeting time.**

Cells: `.` open road, `#` a shop nobody can enter, `-` a narrow lane, and `A`, `B`, `C` the starts (open road).

- A step goes to a side neighbour (up, down, left or right).
- `A` can take up to `speed[0]` steps in a minute, `B` up to `speed[1]` and `C` up to `speed[2]`.
- A friend with speed `1` walks and may use narrow lanes. A friend with speed **2 or more** rides a cycle and **can never enter a `-` cell**.
- Friends may pass through each other and wait.
- A friend needing `d` steps arrives after `ceil(d / speed)` minutes. The meeting happens when the last one arrives.
- Ties: smallest total steps of the three, then smallest row, then smallest column (numbered from 1).

If no cell can be reached by all three, answer `-1`.

Write the function `meetSpot(grid, speed)` (in Python and C: `meet_spot`).
