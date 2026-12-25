A film unit is looking at a town with `n` locations and `m` two-way roads. The town is connected. A shot taken at location `i` is worth `value[i]`.

The director will pick a start location `A` and an end location `B` (they may be the same). The unit will later drive from `A` to `B` along some route that **visits no location twice**. Which route it takes is decided on the day. So a location is **open** for the pair if at least one such route from `A` to `B` passes through it.

**Choose `A` and `B` so that the total value of the open locations is as large as possible, and report that total.** Each location is counted once. `A` and `B` are open too.

Write the function `bestShoot` (in Python and C: `best_shoot`) that returns the total.
