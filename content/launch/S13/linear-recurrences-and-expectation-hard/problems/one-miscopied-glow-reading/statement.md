**Find the place of the one wrongly copied reading and its true value.** There are `6k` readings `g[1], ..., g[6k]`, each from `0` to `998244352`.

The true readings follow a hidden rule: there is an `r` with `1 ≤ r ≤ k`, and weights `c1, ..., cr` with `cr ≠ 0`, such that for every `n > r`

`g[n] = (c1 · g[n-1] + c2 · g[n-2] + ... + cr · g[n-r]) mod 998244353`.

`r` and the weights are unknown; only `k` is known. **At most one** reading was replaced by another number from `0` to `998244352`.

With `6k` readings there is only one possible answer. If the readings already follow such a rule, nothing is wrong.

Write `findMistake(k, readings)` (in Python and C: `find_mistake`) that returns the place and the true value, and place `0` if nothing is wrong.
