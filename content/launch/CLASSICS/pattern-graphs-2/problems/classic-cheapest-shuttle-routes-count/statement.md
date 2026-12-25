A film festival is spread over `n` venues, numbered `1` to `n`. There are `m` shuttle roads. Each road joins two venues, can be used in both directions, and takes `t` seconds. No two roads join the same pair of venues.

You are at venue `1` and the closing show is at venue `n`. A **route** is the sequence of venues you pass through.

**Count the routes from venue 1 to venue n whose total time is the smallest possible.** The count can be huge, so print it modulo `1000000007`. If venue `n` cannot be reached, print `0`.

Write the function `countRoutes(n, roads)` (in Python and C: `count_routes`).
