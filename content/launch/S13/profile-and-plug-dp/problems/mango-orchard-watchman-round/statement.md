**Find the smallest cost of a round that passes every hut, and the number of different plans with this cost, modulo `1000000007`.**

A map has `r` rows and `c` columns of crossings: open (`.`), hut (`*`) or under water (`#`). Lanes join neighbouring crossings in a row or column, each with a cost per walk, same both ways. Lanes touching water cannot be used.

A **round** starts at a crossing, walks along lanes and ends where it started. It passes every hut at least once. Lanes and crossings may be used several times, paying each time.

A **plan** tells, for every lane, how many times it is walked (both directions together). Rounds with the same numbers have the same plan.

Write `watchmanRound(r, c, field, across, down)` (in Python and C: `watchman_round`) that returns the cost and the number of plans, or tells that no round exists.
