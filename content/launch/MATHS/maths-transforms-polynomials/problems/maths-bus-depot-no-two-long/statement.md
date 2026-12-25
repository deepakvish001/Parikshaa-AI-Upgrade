At a bus depot, a driver's **duty** is a row of trips driven one after another. There are `a[L]` different trips that take exactly `L` hours. Any trip may be used again and again.

A trip is **long** when it takes more than `t` hours. For safety, **two long trips may never be next to each other**. Two duties are different when their rows of trips differ, so the order matters.

**For every total time `m` from 1 to `n`, count the duties that take exactly `m` hours.** Print every count modulo `998244353`.

Write the function `timetables(n, t, a)` that returns the `n` counts. `a` has `n + 1` places and `a[0]` is 0.
