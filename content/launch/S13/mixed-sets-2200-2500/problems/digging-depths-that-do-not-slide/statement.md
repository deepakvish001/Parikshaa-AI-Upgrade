A treasure field in the desert is a table of `R` rows and `C` columns of squares. In each square the explorers dig to one depth `d`, a whole number from `0` to `K`. Digging a square to depth `d` brings `g_d` coins, and each square has its own list `g_1, ..., g_K`. A value can be negative, because digging costs money. Depth `0` brings `0` coins.

Sand slides when two neighbours are deep together. For every two squares that share a side, with depths `a` and `b`: if `a + b > T`, the explorers pay `P` coins for **every** unit of `a + b` above `T`. So they pay `P · (a + b - T)` coins. If `a + b ≤ T`, they pay nothing.

**Choose one depth for each square so that the coins from digging minus all payments are as large as possible.** Give this largest number.

Write the function `bestDig(R, C, K, T, P, gain)` (in Python and C: `best_dig`) that returns it.
