Share `n` houses between two cousins so that the later of their two return times is as early as possible.

- Both start at home, point `0`. Houses are numbered `1` to `n`.
- `t[a][b]` is the time from `a` to `b`. It may differ from `t[b][a]`.
- Each house gets its card from exactly one cousin.
- A cousin visits their houses in any order and rides back home.
- A cousin with no house stays home and takes time `0`.

**Print the earliest possible time of the later return.**

Write the function `laterReturn(n, t)` (in Python and C: `later_return`).
