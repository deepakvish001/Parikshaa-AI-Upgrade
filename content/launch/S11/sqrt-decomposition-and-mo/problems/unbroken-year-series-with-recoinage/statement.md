A coin museum has `n` trays in a row, and tray `i` holds a coin of year `year[i]`.

A collector looks at the coins of trays `l` to `r` and writes down the different years he sees. He calls a group of years an **unbroken series** when the years follow one another (like 1951, 1952, 1953) and the group cannot be made longer: the year just before it and the year just after it are not in the section. One year alone can also be a series. Copies of a year do not matter.

Coins are also exchanged. There are `q` events, one after another:

- `1 i x`: the coin in tray `i` is replaced by a coin of year `x`.
- `2 l r`: a question about trays `l` to `r`.

**For every event of type 2, find the number of unbroken series in the section.**

Write the function `seriesCounts(year, events)` (in Python and C: `series_counts`) that returns the answers in order.
