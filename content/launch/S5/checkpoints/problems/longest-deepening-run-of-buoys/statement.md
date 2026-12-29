Find the longest run of consecutive buoys on a rope line whose depths keep increasing.

`n` buoys are numbered `1` to `n`, but the line does **not** follow the numbers. Buoy `i` shows depth `depth[i]` and has a rope to the next buoy `next[i]`; `next[i] = 0` ends the line. The line starts at buoy `head` and passes through every buoy exactly once.

A **deepening run** is buoys one after another on the line, each depth strictly greater than the one before. A single buoy is a run of length 1.

**Return the number of buoys in the longest deepening run.**

Write the function `deepestRun(head, depth, next)` (in Python and C: `deepest_run`). Arrays are indexed from 1. In C++, Java, C and JavaScript the third array is called `nxt`.
