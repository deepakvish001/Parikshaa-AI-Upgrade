**Find how many mats every room needs.**

- There are `n` rooms, numbered `1` to `n`, and `m` corridors.
- Each corridor joins two different rooms. Two rooms may be joined by more than one corridor.
- One mat goes at **each end** of every corridor: a corridor between rooms `u` and `v` needs one mat at `u` and one at `v`.

Write `matCount(n, a, b)` (in Python and C: `mat_count`). Corridor `i` joins `a[i]` and `b[i]`. It returns `n` numbers: the mats for rooms `1, 2, ..., n`.
