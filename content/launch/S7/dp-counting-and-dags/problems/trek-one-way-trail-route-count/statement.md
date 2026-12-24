A trekking club has `n` camps on a hill. The base camp is camp `1` and the summit camp is camp `n`. There are `m` one-way trails. Trail `i` goes from camp `a[i]` to camp `b[i]`, and it always climbs to a bigger number. Two camps may be joined by more than one trail, and these are different trails.

A **route** is a list of trails that starts at camp `1`, follows one trail after another and ends at camp `n`.

**Count the different routes, modulo `1000000007`.**

Write the function `countRoutes(n, a, b)` (in Python and C: `count_routes`) that returns this count.
