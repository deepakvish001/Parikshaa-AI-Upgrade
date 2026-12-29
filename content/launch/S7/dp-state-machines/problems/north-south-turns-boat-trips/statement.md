Choose at most `k` trips that alternate between two fishing grounds, for the largest earning.

For `n` days, being at the north ground on day `i` earns `north[i]` and being at the south ground earns `south[i]`. Values can be negative. A **trip** is a run of days in a row at sea, at one ground.

- The boat makes **at most `k` trips**.
- The trips **take turns**: trip 1 goes north, trip 2 south, trip 3 north, and so on.
- Between two trips the boat spends **at least one day in harbour**, earning 0.

**Return the largest total earning.** The boat may make no trip at all.

Write the function `bestSeasonCatch(n, k, north, south)` (in Python and C: `best_season_catch`) that returns it.
