A support service wants to survey some of the `n` customers it chatted with today. For a group size `k`, it writes down **every** possible group of `k` customers, one group per line. That list has `C(n, k)` lines, the number of ways to choose `k` things out of `n`.

The lines are sent for printing in bundles of exactly `p^e` lines, where `p` is a prime. A size `k` is **neat** if no line is left over, which means that `p^e` divides `C(n, k)`.

**Count the neat sizes `k` with `0 ≤ k ≤ K`.**

You get `t` independent questions. Write the function `countSizes(n, K, p, e)` (in Python and C: `count_sizes`) that answers one of them.
