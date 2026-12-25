The road to the village fair is `L` metres long. There is a fixed water stall at its start and another at its end. `k − 1` food stalls are now placed on the road, each at a random point: every point of the road is equally likely (not only whole metres), and the stalls do not depend on each other.

The stalls cut the road into `k` gaps.

**Find the probability that no gap is longer than `M` metres.**

This probability is always a fraction `p/q`. Print `p · q⁻¹ mod 998244353`, where `q⁻¹` is the number with `q · q⁻¹ mod 998244353 = 1`. Here `L` is smaller than the prime, so it exists.

A fact you may use: if `d₁, …, d_j ≥ 0` have sum `D < L`, the probability that the chosen `j` gaps are **each longer** than their `d` is `((L − D)/L)^(k−1)`.

Write the function `noLongGap(k, L, M)` (in Python and C: `no_long_gap`) that returns the value.
