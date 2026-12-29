**Find the earliest minute at which you can reach crossing `n`, starting at crossing `1` at minute `0`, or `-1` if no lanes lead there.**

There are `n` crossings joined by `m` two-way lanes. Each lane:

- takes `w` minutes to walk;
- has a shutter that repeats a cycle from minute `0`: open for `p` minutes, then closed for `c` minutes.

You may **enter** a lane, from either end, only at a minute when its shutter is open. Once inside, you can always finish it. You may wait at a crossing as long as you like.

Write the function `fastestWalk(n, lanes)` (in Python and C: `fastest_walk`).
