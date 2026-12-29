**Find who sits in each seat after `rounds` reshuffles.** There are `n` seats in one row, and at the start contestant `s` sits in seat `s`. Every round uses the same list of draws `d_n, d_(n-1), ..., d_2`.

One reshuffle goes through the seats `i = n, n-1, ..., 2` in this order. It swaps the people in seat `i` and seat `d_i`, where `1 ≤ d_i ≤ i`.

Write the function `seatingAfter(n, draws, rounds)` (in Python and C: `seating_after`) that returns the contestant in seats `1` to `n`.
