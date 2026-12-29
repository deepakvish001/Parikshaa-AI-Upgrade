**Find the fewest minutes until both cousins are at the gate. If it cannot be done, return -1.**

- A grid has `r` rows and `c` columns. `#` is a stall, `.` open ground, `A` and `B` the two cousins and `G` the gate. A move goes to a cell that shares a side.
- While they are **apart**, a cousin needs `k` minutes for one move.
- After they **meet**, they need only `1` minute for one move.
- Both may walk at the same time, may wait, and may share a cell.
- They must meet in some cell and then walk to the gate **together**. They may meet at the gate, or at any open cell, even at the start of one of them.

Write `leaveTime(grid, k)` (in Python and C: `leave_time`).
