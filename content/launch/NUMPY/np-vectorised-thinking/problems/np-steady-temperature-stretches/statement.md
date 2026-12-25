A lab fridge writes down its temperature once a minute: `n` readings in tenths of a degree. A stretch of `w` readings in a row is **steady** if its warmest reading minus its coldest reading is at most `d`. A sample can be tested only during a steady stretch.

**Count the steady stretches, and give the minute where the first one starts.** Stretches may overlap. Minutes are numbered from 1. If there is no steady stretch, the start is `-1`.

Write `steady_stretches(temps, w, d)`. `temps` is a NumPy integer array of length `n`, and `1 ≤ w ≤ n`. Return two integers `(count, first_start)`.
