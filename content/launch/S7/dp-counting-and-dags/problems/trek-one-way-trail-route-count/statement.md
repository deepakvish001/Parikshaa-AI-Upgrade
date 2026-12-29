Count the routes from camp `1` to camp `n`, modulo `1000000007`.

- There are `n` camps and `m` one-way trails.
- Trail `i` goes from camp `a[i]` to camp `b[i]`, always to a bigger number.
- Two camps may be joined by more than one trail, and these are different trails.
- A **route** is a list of trails followed one after another from camp `1` to camp `n`.

**Return the number of different routes modulo `1000000007`.**

Write the function `countRoutes(n, a, b)` (in Python and C: `count_routes`) that returns this count.
