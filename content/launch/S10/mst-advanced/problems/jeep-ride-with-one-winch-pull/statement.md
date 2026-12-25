There are `n` hill villages and `m` two-way roads. Road `i` joins villages `u[i]` and `v[i]` and has steepness `w[i]`.

A jeep with engine strength `s` can drive on any road of steepness at most `s`. The jeep also has a winch. **At most once** during a trip, the winch can pull the jeep along **one road of any steepness**, from one end of that road to the other.

There are `q` trips. Trip `j` goes from village `a[j]` to village `b[j]`. **For each trip, find the smallest engine strength `s ≥ 0` with which the trip is possible.** If it is not possible with any strength, the answer is `-1`.

Write the function `winchStrength(n, m, q, u, v, w, a, b)` (in Python and C: `winch_strength`) that returns the answers in order.
