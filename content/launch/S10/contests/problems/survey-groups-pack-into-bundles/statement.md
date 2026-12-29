Count the group sizes `k` for which `C(n, k)` is divisible by `p^e`.

- `C(n, k)` is the number of ways to choose `k` things out of `n`. It is the number of lines in the list of all groups of `k` customers.
- The lines are printed in bundles of exactly `p^e` lines, where `p` is a prime.
- A size `k` is **neat** if no line is left over, which means `p^e` divides `C(n, k)`.

**Count the neat sizes `k` with `0 ≤ k ≤ K`.**

You get `t` independent questions. Write the function `countSizes(n, K, p, e)` (in Python and C: `count_sizes`) that answers one of them.
