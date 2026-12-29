There are `n` sessions; session `i` needs one hall from minute `start[i]` until minute `end[i]`. **Find the smallest number of halls that is enough for all sessions that remain.**

- A hall freed at minute `t` can take a session that starts at minute `t`.
- You may **call off at most `k` sessions**.
- A session with `fixed[i] = 1` **cannot be called off**.

Write `fewestHalls(n, k, start, end, fixed)` (in Python and C: `fewest_halls`). If every session can be called off and `k` allows it, the answer is `0`.
