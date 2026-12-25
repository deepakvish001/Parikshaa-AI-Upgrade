In a physics lab, `n` glass cups stand in a ring, numbered `0, 1, ..., n-1` clockwise. After cup `n-1` comes cup `0` again. Cup `0` has a hole in its bottom; all other cups are whole.

A drop of mercury starts in cup `s`. The table shakes, and every second the drop jumps from its cup `i` to one of four places on the ring: 2 steps back, 1 step back, 1 step forward or 2 steps forward (forward is clockwise). Each cup `i` is bent in its own way: it has four weights `p, q, u, v`, and these four jumps have the probabilities `p/T`, `q/T`, `u/T`, `v/T`, where `T = p + q + u + v`.

The drop is gone as soon as it **lands in** cup `0`. A jump of 2 steps **over** cup `0`, from cup `n-1` to cup `1` or from cup `1` to cup `n-1`, does not catch it.

**Find the expected number of seconds until the drop is gone, modulo `998244353`.** The expected value is a fraction `A/B` in lowest terms; print `A · B^(-1) mod 998244353`, where `B^(-1)` is the inverse of `B` modulo `998244353`. In all tests the inverse exists.

Write the function `expectedSeconds(n, s, weights)` (in Python and C: `expected_seconds`) that returns this number.
