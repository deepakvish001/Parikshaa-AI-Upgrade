There are `n` pits in one row, and the seed in pit `i` sprouts with chance `p[i]` percent, independently. A **patch** is a longest run of side-by-side pits that all sprouted: with `S` sprouted and `.` empty, the row `SS.S..SSS` has 3 patches. Then come `q` changes, one after another; a change `(i, x)` sets `p[i]` to `x` percent, and it stays so.

**Find the expected number of patches before any change and after each change. Give each value multiplied by `10000`;** it is then always a whole number. The **expected value** is the average over all outcomes, weighted by chance.

Write the function `patchForecast(n, p, changes)` (in Python and C: `patch_forecast`) that returns these `q + 1` numbers.
