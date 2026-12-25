A research boat has tied `n` buoys into one long line. The buoys are numbered `1` to `n`, but the line does **not** follow the numbers. Each buoy `i` shows the depth of water `depth[i]` below it, and it has a rope to the next buoy `next[i]`. `next[i] = 0` means the line ends there. The line starts at buoy `head` and passes through every buoy exactly once.

A **deepening run** is a group of buoys that come one after another on the line, where each depth is strictly greater than the depth just before it.

**Find the number of buoys in the longest deepening run.** A single buoy is a run of length 1.

Write the function `deepestRun(head, depth, next)` (in Python and C: `deepest_run`) that returns this number. The arrays are indexed from 1. In C++, Java, C and JavaScript the third array is called `nxt`.
