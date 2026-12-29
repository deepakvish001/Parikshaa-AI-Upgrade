Count the days from `A` to `B`, both included, that have exactly `X` untidy pots.

On day `n` there are `n + 1` pots numbered `0` to `n`, and pot `k` gets exactly `C(n, k)` seeds, where `C(n, k)` is the number of ways to choose `k` things out of `n`.

`p` is a prime. A pot is **untidy** if `p` does not divide `C(n, k)`. The calendar starts at day `0`.

**Return the number of such days.**

Write the function `countDays(A, B, p, X)` (in Python and C: `count_days`).
