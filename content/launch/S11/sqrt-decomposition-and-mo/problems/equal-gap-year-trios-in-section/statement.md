`n` trays stand in a row, and tray `i` holds a coin of year `year[i]`. A **trio with gap `d`** is three coins whose years are `a`, `a + d` and `a + 2d`, all from trays `l` to `r`, in any order of trays.

**For each of the `q` questions `(l, r, d)`, find the number of different years `a` with which a trio can be made.**

- Extra coins of the same year do not add to the count.
- One year `a` counts even when its coins are also used by the trios of other starts.

Write the function `trioCounts(year, l, r, d)` (in Python and C: `trio_counts`) that returns the answers in order.
