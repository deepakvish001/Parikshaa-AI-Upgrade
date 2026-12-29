`n` trays stand in a row, and tray `i` holds a coin of year `year[i]`. Among the different years in trays `l` to `r`, an **unbroken series** is a group of years that follow one another (like 1951, 1952, 1953) and cannot be made longer. One year alone can be a series, and copies of a year do not matter.

There are `q` events:

- `1 i x`: the coin in tray `i` is replaced by a coin of year `x`.
- `2 l r`: a question about trays `l` to `r`.

**For every event of type 2, find the number of unbroken series in the section.**

Write the function `seriesCounts(year, events)` (in Python and C: `series_counts`) that returns the answers in order.
