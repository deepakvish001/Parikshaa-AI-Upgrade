The residents' society of a big housing colony in Lucknow keeps night guards at the main gate. The night is counted in minutes from `0` to `T`. There are `n` guard shifts already booked: shift `i` covers the gate **from minute `a[i]` to minute `b[i]`**, that is, the minutes `a[i], a[i] + 1, ..., b[i] − 1`. Shifts may overlap, and a minute counts as covered if at least one guard is there.

Secretary Mishra ji can hire **one more guard** for exactly `D` minutes in a row. The extra guard starts at a whole minute `x` with `0 ≤ x ≤ T − D`, and covers the minutes `x` to `x + D − 1`.

**Print the largest number of minutes of the night, from `0` to `T − 1`, that can be covered after hiring the extra guard.**

Write the functions `mergeShifts(shifts)` and `bestCover(shifts, T, D)` (in Python: `merge_shifts`, `best_cover`; in C: `best_cover`). The night can be `10^9` minutes long, so trying every start minute is too slow, and there can be `4 · 10^4` shifts, so merging all shifts again for every candidate start is too slow as well.
