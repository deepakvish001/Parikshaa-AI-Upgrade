A gardener keeps a calendar that starts at day `0`. On day `n` he sets out `n + 1` pots, numbered `0` to `n`, and drops exactly `C(n, k)` seeds into pot `k`. Here `C(n, k)` is the number of ways to choose `k` things out of `n`.

He packs seeds in packets of `p`, where `p` is a prime. A pot is **untidy** if its seeds cannot be packed with nothing left over, that is, `p` does not divide `C(n, k)`.

**Count the days from `A` to `B`, both included, that have exactly `X` untidy pots.**

Write the function `countDays(A, B, p, X)` (in Python and C: `count_days`) that returns the number of such days.
