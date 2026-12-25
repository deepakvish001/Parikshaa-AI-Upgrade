Farida is a conductor on a city bus. At each stop she writes down how many people are on the bus, giving a list `count` in the order of the stops.

**Say whether there are three stops, one after another in time but not necessarily next to each other, where the count rises strictly.** In other words, are there positions `i < j < k` with `count[i] < count[j] < count[k]`?

Write the function `risingTriple(count)` (in Python and C: `rising_triple`) that returns `1` for yes and `0` for no. Aim for one pass over the list and only a few extra variables.
