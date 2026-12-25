A crystal glows in the dark, and every hour a chemist writes down its glow, a number from `0` to `998244352`. She made `6k` readings `g[1], ..., g[6k]`.

The true readings follow a hidden rule. There is a number `r` with `1 ≤ r ≤ k`, and there are weights `c1, ..., cr` with `cr ≠ 0`, such that for every `n > r`

`g[n] = (c1 · g[n-1] + c2 · g[n-2] + ... + cr · g[n-r]) mod 998244353`.

Nobody remembers `r` or the weights; only the limit `k` is known.

Her assistant copied the readings into a new notebook, and the old one is lost. He copied **at most one** reading wrongly, as some other number from `0` to `998244352`.

**Find the place of the wrong reading and its true value.** It can be shown that with `6k` readings there is only one possible answer. If the copied readings already follow such a rule, nothing is wrong.

Write the function `findMistake(k, readings)` (in Python and C: `find_mistake`) that returns the place and the true value, and place `0` if nothing is wrong.
