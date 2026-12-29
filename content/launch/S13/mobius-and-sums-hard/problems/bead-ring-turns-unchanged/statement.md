**Over every length `m` from `1` to `n` and every pattern of that length, sum the number of quiet turns, modulo `1000000007`.**

A ring of length `m` has places `0` to `m - 1`, each with one bead of `k` colours. A **pattern** colours every place, so there are `k^m` patterns.

A **turn** by `t` places, `0 ≤ t < m`, moves the bead of place `i` to place `(i + t) mod m`. It is **quiet** for a pattern if every place shows the same colour after as before. The turn by `0` is always quiet.

Write `quietTurns(n, k)` (in Python and C: `quiet_turns`) that returns this sum.
