Choose trips for the largest earning, where trips have a minimum length and a minimum rest between them.

For the next `n` days, being at sea on day `i` earns `catch[i]` rupees, which can be negative. A **trip** is a run of days in a row at sea.

- Every trip lasts **at least `m` days**.
- After a trip ends, the boat stays in harbour **at least `r` days** before it can leave again.

The boat is free on day `1`. The last trip must also have at least `m` days, all inside the `n` days. The boat may never go out.

**Return the largest total earning.**

Write the function `bestHaul(n, m, r, catch)` (in Python and C: `best_haul`) that returns it.
