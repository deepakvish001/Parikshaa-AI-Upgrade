For each load `w`, find the fewest stones needed to weigh it on a balance.

- One box has `p` stones of `a` kilos, the other `s` stones of `b` kilos.
- The vegetables are on one pan. **Stones may go on either pan:** on the other pan a stone adds its weight; beside the vegetables it subtracts it.
- The balance is level when (stones on the other pan) minus (stones beside the vegetables) is exactly `w`.

**For each `w`, find the fewest stones, or `-1` if it cannot be weighed.** Each buyer is served separately with full boxes.

Write the function `stonesNeeded(a, b, p, s, loads)` (in Python and C: `stones_needed`).
