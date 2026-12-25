An ambulance store has `n` crates on a shelf, in a row. There are `b` kinds of supplies, numbered `0` to `b-1`. Crate `i` is described by the number `c[i]`: bit `j` of `c[i]` is `1` if the crate holds supply `j`.

A crew takes a **run**: some crates that are next to each other. A run is **good** if, for **every** supply `j` from `0` to `b-1`:

- at least `1` crate of the run holds supply `j`, and
- at most `k` crates of the run hold supply `j`.

**Count the good runs.** Runs at different places count as different, even if they look the same.

Write the function `countRuns(c, b, k)` (in Python and C: `count_runs`).
