For every seat, find who finally solves a doubt that keeps moving to a nearer student with higher marks.

`n` students sit in one row on seats `1` to `n`; seat `i` has `m[i]` marks. A student with a doubt asks the **nearest student with strictly higher marks**, left or right (distance is the difference of seat numbers). If one on each side is equally near, ask the one with **higher marks**; if marks are also equal, the **left** one.

The asked student passes the doubt on **by the same rule**, using their own seat and marks, until it reaches someone with nobody higher. That student solves it.

**Return the solver's seat for every seat.** A student with nobody higher solves their own doubt.

Write the function `doubtSolvers(n, m)` (in Python and C: `doubt_solvers`).
