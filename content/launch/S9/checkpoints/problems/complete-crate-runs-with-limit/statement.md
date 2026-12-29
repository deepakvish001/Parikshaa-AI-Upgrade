**Count the good runs of neighbouring crates.** There are `n` crates in a row and `b` kinds of supplies, numbered `0` to `b-1`. Bit `j` of the number `c[i]` is `1` if crate `i` holds supply `j`.

A run is **good** if, for **every** supply `j` from `0` to `b-1`:

- at least `1` crate of the run holds supply `j`, and
- at most `k` crates of the run hold supply `j`.

Runs at different places count as different, even if they look the same.

Write the function `countRuns(c, b, k)` (in Python and C: `count_runs`).
