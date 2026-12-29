There are `n` actors, and each must get exactly one of two call times, `x` or `y` (in minutes). There are also `m` bans: a ban `a p b q` says actor `a` using option `p` and actor `b` using option `q` **cannot both happen**. Option `1` is `x`, option `2` is `y`.

**Find the smallest spread of a plan that breaks no ban.** The **spread** is the latest chosen call time minus the earliest chosen one. If every plan breaks some ban, return `-1`.

Write the function `closestCallTimes(n, times, bans)` (in Python and C: `closest_call_times`).
