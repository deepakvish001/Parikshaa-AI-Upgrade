**Choose a depth for each square of an `R` × `C` grid so that digging coins minus payments is as large as possible, and return that number.** Each depth `d` is a whole number from `0` to `K`. Digging a square to depth `d` brings `g_d` coins; each square has its own list `g_1, ..., g_K`. Values can be negative. Depth `0` brings `0` coins.

For every two squares sharing a side, with depths `a` and `b`: if `a + b > T`, you pay `P · (a + b - T)` coins, that is `P` for **every** unit above `T`. If `a + b ≤ T`, you pay nothing.

Write `bestDig(R, C, K, T, P, gain)` (in Python and C: `best_dig`) that returns it.
