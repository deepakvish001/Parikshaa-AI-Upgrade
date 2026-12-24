A fishing boat plans `n` days. There are two fishing grounds. On day `i`, being at the north ground earns `north[i]` and being at the south ground earns `south[i]`. A value can be negative.

A **trip** is a run of days in a row at sea, at one ground. The fishing union has these rules:
- the boat makes **at most `k` trips**,
- the trips **take turns**: trip 1 goes north, trip 2 south, trip 3 north, and so on, and
- between two trips the boat spends **at least one day in harbour**, earning 0.

**Find the largest total earning.** The boat may make no trip at all.

Write the function `bestSeasonCatch(n, k, north, south)` (in Python and C: `best_season_catch`) that returns it.
