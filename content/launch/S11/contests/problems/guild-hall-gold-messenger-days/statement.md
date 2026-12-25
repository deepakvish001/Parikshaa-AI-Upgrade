The goldsmiths' guild of Sonapur has `n` workshops. Workshop `1` is the guild hall. A courier can carry gold along `m` lanes. Lane `i` joins workshops `u` and `v`, can be used in both directions, and is open on every day from `l` to `r`, both included. On other days it is closed.

On a given day a workshop is **supplied** if the courier can walk from the guild hall to it along lanes that are open on that day, one after another.

The days are numbered `1` to `D`. **For every workshop, print on how many days it is supplied.** The guild hall is supplied on all `D` days.

Write the function `reachDays(n, days, lanes)` (in Python and C: `reach_days`) that returns the `n` numbers.
