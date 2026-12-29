Find the smallest total sailing time from the jetty that lifts every net exactly once.

- The boat starts at the jetty, point `0`. There are `n` nets at points `1` to `n`.
- The time from point `a` to point `b` is `t[a][b]`. It need not equal the time back.
- Each net is lifted exactly once.
- The trip ends at the last net. The boat does **not** return.

**Return the smallest total time.**

Write the function `shortestTrip(n, t)` (in Python and C: `shortest_trip`).
