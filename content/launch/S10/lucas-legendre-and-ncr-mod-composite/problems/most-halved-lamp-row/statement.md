A garden has a row of `n + 1` lamps, numbered `0` to `n`. Lamp `k` holds exactly `C(n, k)` drops of oil, where `C(n, k)` is the number of ways to choose `k` things out of `n`.

For a prime `p`, the **depth** of a lamp is the largest `e` such that `p^e` divides its number of drops.

**Find the largest depth in the row, and the smallest lamp number that has it.**

Write the function `deepestSplit(n, p)` (in Python and C: `deepest_split`) that returns the depth and the lamp number.
