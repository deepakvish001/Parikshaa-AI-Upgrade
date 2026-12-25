A school has `n` rooms, numbered `1` to `n`, and `m` corridors. Each corridor joins two different rooms. Two rooms may be joined by more than one corridor.

The school puts one doormat at **each end** of every corridor. So a corridor between rooms `u` and `v` needs one mat at room `u` and one mat at room `v`.

**Find how many mats every room needs.**

Write the function `matCount(n, a, b)` (in Python and C: `mat_count`). Corridor `i` joins `a[i]` and `b[i]`. It returns `n` numbers: the mats for rooms `1, 2, ..., n`.
