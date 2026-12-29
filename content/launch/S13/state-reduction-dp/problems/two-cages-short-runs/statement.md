**Find the smallest total travel of both cages for all `n` jobs.** Cage `A` starts at level `p`, cage `B` at `q`. Jobs are done in the given order, one at a time. For job `i` one cage goes empty from its level to `from[i]`, loads, carries to `to[i]` and waits there. The other does not move.

**No cage may do more than `limit` jobs in a row.** A job by the other cage restarts the count.

Going from level `x` to `y` is `|x − y|` travel, empty or loaded.

Write `leastTravel(n, limit, p, q, from, to)` (in Python and C: `least_travel`) that returns this total.
