`n` workshops, with workshop `1` the guild hall, are joined by `m` lanes. Lane `i` joins workshops `u` and `v`, works in both directions, and is open on every day from `l` to `r`, both included; on other days it is closed.

On a given day a workshop is **supplied** if it can be reached from the guild hall along lanes open on that day. The days are numbered `1` to `D`.

**For every workshop, print on how many days it is supplied.** The guild hall is supplied on all `D` days.

Write the function `reachDays(n, days, lanes)` (in Python and C: `reach_days`) that returns the `n` numbers.
