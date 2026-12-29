A road is `L` metres long, with a fixed stall at each end. `k − 1` more stalls are placed at random points: every point of the road is equally likely (not only whole metres), independently. They cut the road into `k` gaps.

**Find the probability that no gap is longer than `M` metres.**

It is always a fraction `p/q`. Print `p · q⁻¹ mod 998244353`, where `q⁻¹` is the number with `q · q⁻¹ mod 998244353 = 1`. `L` is smaller than the prime, so it exists.

A fact you may use: if `d₁, …, d_j ≥ 0` have sum `D < L`, the probability that the chosen `j` gaps are **each longer** than their `d` is `((L − D)/L)^(k−1)`.

Write the function `noLongGap(k, L, M)` (in Python and C: `no_long_gap`) that returns the value.
