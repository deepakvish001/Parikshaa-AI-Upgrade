A coin museum has `n` trays in a row, and tray `i` holds a coin of year `year[i]`.

For a display, the curator wants three coins whose years are `a`, `a + d` and `a + 2d`: **a trio with gap `d`**. All three coins must come from trays `l` to `r`. The order of the trays does not matter.

**For each of the `q` questions `(l, r, d)`, find the number of different years `a` with which a trio can be made.** Extra coins of the same year do not add to the count. One year `a` can be the start of a trio even when its coins are also used by the trios of other starts.

Write the function `trioCounts(year, l, r, d)` (in Python and C: `trio_counts`) that returns the answers in order.
