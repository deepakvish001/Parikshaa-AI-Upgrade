**For each of `q` nights, count the safe ruins.** `n` ruins are joined by `n - 1` tunnels, and every ruin can be reached from every other.

A night has `k` camps at different ruins. The camp at ruin `c_i` can help at every ruin at most `r_i` tunnels away (its own ruin is `0` tunnels away).

A ruin is **safe** if at most one of the `k` camps can **not** help there, that is, at least `k - 1` camps can help. Nights do not affect each other.

Write `safeRuins(n, tunnels, nights)` (in Python and C: `safe_ruins`) that returns the `q` answers.
