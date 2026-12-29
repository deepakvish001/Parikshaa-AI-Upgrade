A night has the minutes `0` to `T − 1`. There are `n` guard shifts already booked: shift `i` covers the minutes `a[i], a[i] + 1, ..., b[i] − 1`. Shifts may overlap, and a minute is covered if at least one guard is there.

You can add **one more guard** for exactly `D` minutes in a row. The guard starts at a whole minute `x` with `0 ≤ x ≤ T − D` and covers `x` to `x + D − 1`.

**Print the largest number of minutes, from `0` to `T − 1`, that can be covered after adding the extra guard.**

Write the functions `mergeShifts(shifts)` and `bestCover(shifts, T, D)` (in Python: `merge_shifts`, `best_cover`; in C: `best_cover`). The night can be `10^9` minutes long, so trying every start minute is too slow. There can be `4 · 10^4` shifts, so merging all shifts again for every candidate start is too slow as well.
