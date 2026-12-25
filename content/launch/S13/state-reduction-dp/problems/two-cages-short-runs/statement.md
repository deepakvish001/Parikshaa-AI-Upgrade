Two cages, `A` and `B`, move up and down in two neighbouring mine shafts. At the start `A` is at level `p` and `B` is at level `q`. There are `n` jobs, and they must be done strictly in the given order, one at a time. For job `i` one cage goes empty from its current level to level `from[i]`, loads coal, and carries it to level `to[i]`. It then waits there until it gets its next job. The other cage does not move meanwhile.

The motors get hot: **no cage may do more than `limit` jobs in a row**. When the other cage does a job in between, the count starts again.

The travel of a cage is the number of levels it passes, empty or loaded: going from level `x` to level `y` is `|x − y|`.

**Find the smallest total travel of both cages for all jobs.**

Write the function `leastTravel(n, limit, p, q, from, to)` (in Python and C: `least_travel`) that returns this total.
