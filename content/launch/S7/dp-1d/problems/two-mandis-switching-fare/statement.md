Pick a market for each of `n` days to keep the most money.

- On day `i` you earn `river[i]` rupees at the river market or `station[i]` at the station market.
- You may start in either market for free.
- **Every time you change market between two days, you pay a fare of `f` rupees.**

**Return the largest total earnings minus fares.**

Write the function `bestEarning(river, station, f)` (in Python and C: `best_earning`) that returns this amount.
