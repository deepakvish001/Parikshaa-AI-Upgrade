A night market has `n` crossings joined by `m` two-way lanes. You start at crossing `1` at minute `0` and want to reach crossing `n`.

Each lane takes `w` minutes to walk and has a shutter that repeats a cycle from minute `0`: open for `p` minutes, then closed for `c` minutes. You may **enter** the lane, from either end, only at a minute when the shutter is open. Once inside, you can always finish it. You may wait at a crossing as long as you like.

**Find the earliest minute at which you can reach crossing `n`, or `-1` if no lanes lead there.**

Write the function `fastestWalk(n, lanes)` (in Python and C: `fastest_walk`).
