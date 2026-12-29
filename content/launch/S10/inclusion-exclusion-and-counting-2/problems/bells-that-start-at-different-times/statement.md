Among the seconds `1, 2, ..., T`, count those at which at least one of `k` bells rings.

Bell `i` rings first at second `start[i]`, then after every `period[i]` seconds: at `start[i]`, `start[i] + period[i]`, `start[i] + 2 * period[i]`, and so on. It is silent before `start[i]`.

A second counts once, however many bells ring then. **Return the count.**

Write the function `ringingSeconds(T, start, period)` (in Python and C: `ringing_seconds`).
