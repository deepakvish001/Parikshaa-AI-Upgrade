A carpentry workshop has `n` joiners standing in a line and `n` benches in a line facing them. A grid `can` says who may work where: `can[i][j]` is `1` when joiner `i` may use bench `j`.

A **plan** gives every joiner exactly one allowed bench, and no bench gets two joiners. An air hose runs straight from each joiner to his bench. Benches are numbered from left to right, like the joiners. The hoses of joiners `i < k` **cross** when joiner `i` has a bench with a larger number than the bench of joiner `k`.

A plan is **calm** if the number of crossing pairs is even, and **tangled** if it is odd.

**Find the number of calm plans minus the number of tangled plans, modulo 998244353.** The result is always a value from `0` to `998244352`.

Write the function `hoseBalance(n, can)` (in Python and C: `hose_balance`).
