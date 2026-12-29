A connected town has `n` locations and `m` two-way roads. Location `i` has a value `value[i]`.

Pick a start location `A` and an end location `B` (they may be the same). A location is **open** for the pair if at least one route from `A` to `B` that **visits no location twice** passes through it.

**Choose `A` and `B` so that the total value of the open locations is as large as possible, and report that total.** Each location is counted once. `A` and `B` are open too.

Write the function `bestShoot` (in Python and C: `best_shoot`) that returns the total.
