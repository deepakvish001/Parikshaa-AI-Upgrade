Baljit sows `n` pits in one straight row. The seed in pit `i` sprouts with chance `p[i]` percent, independently of all other pits. A **patch** is a longest run of side-by-side pits that all sprouted. For example, if `S` is a sprouted pit and `.` an empty one, the row `SS.S..SSS` has 3 patches.

The **expected value** of the number of patches is its average over all outcomes, each outcome weighted by its chance.

Then Baljit changes seeds `q` times, one change after another. A change `(i, x)` sets `p[i]` to `x` percent, and it stays so.

**Find the expected number of patches before any change and after each change. Give each value multiplied by `10000`;** it is then always a whole number.

Write the function `patchForecast(n, p, changes)` (in Python and C: `patch_forecast`) that returns these `q + 1` numbers.
