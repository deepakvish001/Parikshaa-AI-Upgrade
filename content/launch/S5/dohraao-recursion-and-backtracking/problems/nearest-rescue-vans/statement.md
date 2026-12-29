Call the `k` nearest vans and report the last one called and the distance they drive.

`n` vans are numbered `1` to `n`. Van `i` is at `p_i` metres, the tanker at `x`, and the distance is `|p_i - x|`. Two vans may share a place.

Vans are called **nearest first**; with the **same distance**, the **smaller number** first. Exactly `k` vans are called.

**Print the number of the `k`-th van called, and the total distance the `k` vans drive.**

Write `callVans(p, x, k)` (in Python and C: `call_vans`) that returns both.

There can be `10^5` vans. A distance can be `2 · 10^9`, just below `2^31 − 1`, and the total `2 · 10^14`: use 64-bit integers (`long long` in C++ and C, `long` in Java).
