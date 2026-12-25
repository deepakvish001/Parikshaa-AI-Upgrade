A mango orchard is a map of `r` rows and `c` columns of crossings. A crossing is open (`.`), has a hut (`*`), or is under water (`#`). A lane joins every two crossings that are next to each other in a row or in a column. Every lane has a cost: the lamp oil that one walk along it needs, the same in both directions. Nobody can stand on a crossing under water, so the lanes that touch it cannot be used.

Every night the watchman makes a **round**: he starts at a crossing, walks along lanes and ends at the crossing where he started. He must pass every hut at least once. He may use a lane several times, in any direction, and pay its cost each time. He may also pass a crossing several times.

The **plan** of a round tells for every lane how many times it is walked, both directions together. Two rounds with the same numbers have the same plan, even if the lanes are walked in another order.

**Find the smallest cost of a round, and the number of different plans that have this cost, modulo `1000000007`.**

Write the function `watchmanRound(r, c, field, across, down)` (in Python and C: `watchman_round`) that returns the cost and the number of plans, or tells that no round exists.
