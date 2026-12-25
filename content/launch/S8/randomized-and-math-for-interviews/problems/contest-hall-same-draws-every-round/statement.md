A coding contest has `n` seats in one row. At the start, contestant `s` sits in seat `s`. Before every round the seats are reshuffled with a saved list of draws `d_n, d_(n-1), ..., d_2`.

One reshuffle goes through the seats `i = n, n-1, ..., 2` in this order. It swaps the people in seat `i` and seat `d_i`, where `1 ≤ d_i ≤ i`. The organiser is lazy: **the same draws are used before every round**.

**Find who sits in each seat after `rounds` reshuffles.**

Write the function `seatingAfter(n, draws, rounds)` (in Python and C: `seating_after`) that returns the contestant in seats `1` to `n`.
