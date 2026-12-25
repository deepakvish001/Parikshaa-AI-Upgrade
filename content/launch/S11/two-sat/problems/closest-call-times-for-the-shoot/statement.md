A film shoot has `n` actors. The office has offered every actor two possible call times, `x` and `y` (in minutes), and each actor must get exactly one of them.

There are also `m` bans. A ban `a p b q` says: actor `a` using their option `p` and actor `b` using their option `q` **cannot both happen**. Option `1` is `x`, option `2` is `y`.

The director does not want people waiting. The **spread** of a plan is the latest chosen call time minus the earliest chosen call time.

**Find the smallest spread of a plan that breaks no ban.** If every plan breaks some ban, return `-1`.

Write the function `closestCallTimes(n, times, bans)` (in Python and C: `closest_call_times`).
