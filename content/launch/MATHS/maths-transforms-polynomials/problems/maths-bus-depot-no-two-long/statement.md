A **duty** is a row of trips driven one after another. There are `a[L]` different trips that take exactly `L` hours, and any trip may be used again and again. A trip is **long** when it takes more than `t` hours, and **two long trips may never be next to each other**.

**For every total time `m` from 1 to `n`, count the duties that take exactly `m` hours**, modulo `998244353`. Duties are different when their rows of trips differ, so order matters.

Write the function `timetables(n, t, a)` that returns the `n` counts. `a` has `n + 1` places and `a[0]` is 0.
