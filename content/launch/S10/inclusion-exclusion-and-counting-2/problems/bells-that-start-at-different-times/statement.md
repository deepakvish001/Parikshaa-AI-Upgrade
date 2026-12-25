A temple has `k` bells. Bell `i` rings for the first time at second `start[i]`, and then again after every `period[i]` seconds: at `start[i]`, `start[i] + period[i]`, `start[i] + 2 * period[i]`, and so on. It is silent before `start[i]`.

**Among the seconds `1, 2, ..., T`, count those at which at least one bell rings.** A second counts once, however many bells ring then.

Write the function `ringingSeconds(T, start, period)` (in Python and C: `ringing_seconds`) that returns this count.
