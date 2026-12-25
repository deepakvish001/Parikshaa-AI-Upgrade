Two cousins are at different places of a village fair drawn as a grid of `r` rows and `c` columns. `#` is a stall, `.` is open ground, `A` and `B` are the two cousins and `G` is the gate. A move goes to a cell that shares a side.

Each cousin has a heavy sack. While they are **apart**, a cousin needs `k` minutes for one move. After they **meet**, they carry the two sacks between them and need only `1` minute for one move. Both may walk at the same time, may wait, and may share a cell.

They must meet in some cell and then walk to the gate **together**. They may meet at the gate, or at any open cell, even at the start of one of them.

**Find the fewest minutes until both cousins are at the gate. If it cannot be done, return -1.**

Write the function `leaveTime(grid, k)` (in Python and C: `leave_time`).
