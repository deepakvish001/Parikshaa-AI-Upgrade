**Find the expected number of seconds until a drop lands in cup `0`, modulo `998244353`.** `n` cups stand in a ring, numbered `0, 1, ..., n-1` clockwise, and after cup `n-1` comes cup `0`.

The drop starts in cup `s`. Every second it jumps from cup `i` 2 steps back, 1 step back, 1 step forward or 2 steps forward (forward is clockwise). Cup `i` has weights `p, q, u, v`, and these jumps have probabilities `p/T`, `q/T`, `u/T`, `v/T`, where `T = p + q + u + v`.

The drop is gone as soon as it **lands in** cup `0`. A 2-step jump **over** cup `0`, from cup `n-1` to cup `1` or back, does not catch it.

For an expected value `A/B` in lowest terms print `A · B^(-1) mod 998244353`, where `B^(-1)` is the inverse of `B` modulo `998244353`. In all tests it exists.

Write `expectedSeconds(n, s, weights)` (in Python and C: `expected_seconds`) that returns this number.
