A college fest has `n` sessions. Session `i` needs one hall from minute `start[i]` until minute `end[i]`. A hall freed at minute `t` can take a session that starts at minute `t`.

The organisers may **call off at most `k` sessions** to save rent. A session with `fixed[i] = 1` has a chief guest and **cannot be called off**.

**Find the smallest number of halls that is enough for all sessions that remain.**

Write `fewestHalls(n, k, start, end, fixed)` (in Python and C: `fewest_halls`). If every session can be called off and `k` allows it, the answer is `0`.
