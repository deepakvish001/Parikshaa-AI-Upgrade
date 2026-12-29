Split `w` kilos into `k` sacks so that the largest possible `g` divides every sack.

- Each sack is a whole number of kilos, at least `lo` and at most `hi`.
- One stone of `g` kilos checks all sacks, so `g` must divide every sack's weight.

**Print the largest possible `g` and then the `k` weights.** If the load cannot be packed, print only `-1`. Any correct list is accepted.

Write the function `splitLoad(w, k, lo, hi)` (in Python and C: `split_load`).
