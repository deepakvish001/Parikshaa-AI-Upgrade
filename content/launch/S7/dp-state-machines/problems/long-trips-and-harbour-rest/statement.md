A deep-sea fishing boat looks at the next `n` days. If it is at sea on day `i`, it earns `catch[i]` rupees. The number can be negative on a stormy day.

A **trip** is a run of days in a row at sea. The owner has two rules:
- every trip lasts **at least `m` days**, and
- after a trip ends, the boat stays in harbour **at least `r` days** before it can leave again.

The boat is free on day `1`. The last trip must also have at least `m` days, all inside the `n` days. The boat may never go out.

**Find the largest total earning.**

Write the function `bestHaul(n, m, r, catch)` (in Python and C: `best_haul`) that returns it.
