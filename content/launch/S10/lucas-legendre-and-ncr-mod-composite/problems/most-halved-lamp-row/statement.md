Find the largest depth among `C(n, 0)` to `C(n, n)`, and the smallest position that has it.

A row has `n + 1` lamps, numbered `0` to `n`. Lamp `k` holds exactly `C(n, k)` drops of oil, the number of ways to choose `k` things out of `n`.

For a prime `p`, the **depth** of a lamp is the largest `e` such that `p^e` divides its number of drops.

**Return the largest depth and the smallest lamp number that has it.**

Write the function `deepestSplit(n, p)` (in Python and C: `deepest_split`).
