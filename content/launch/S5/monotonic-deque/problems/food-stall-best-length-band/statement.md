A chaat stall would earn `p[i]` rupees on day `i` of `n` days; `p[i]` can be negative. A booking is a run of days in a row, from `s` to `e`, **at least `L` days** long and **at most `R` days** long.

**Print the largest total profit, `p[s] + ... + p[e]`, of an allowed booking.** It can be negative: if every allowed booking loses money, print the smallest loss.

Write the function `bestStretch(p, L, R)` (in Python and C: `best_stretch`), which returns that total.
