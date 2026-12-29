`temps` holds `n` readings, one per minute. A stretch of `w` readings in a row is **steady** if its largest reading minus its smallest is at most `d`.

**Count the steady stretches, and give the minute where the first one starts.** Stretches may overlap, and minutes are numbered from 1. If there is no steady stretch, the start is `-1`.

Write `steady_stretches(temps, w, d)`. `temps` is a NumPy integer array of length `n`, and `1 ≤ w ≤ n`. Return two integers `(count, first_start)`.
