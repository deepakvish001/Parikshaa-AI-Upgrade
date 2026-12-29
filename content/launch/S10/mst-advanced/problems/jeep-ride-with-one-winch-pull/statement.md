For each trip, find the smallest engine strength that gets the jeep from one village to the other, with one free road.

There are `n` villages and `m` two-way roads. Road `i` joins villages `u[i]` and `v[i]` and has steepness `w[i]`.

A jeep with strength `s` can drive on any road of steepness at most `s`. **At most once** in a trip, a winch can pull it along **one road of any steepness**, from one end to the other.

Trip `j` goes from village `a[j]` to village `b[j]`. **For each of `q` trips, return the smallest `s ≥ 0` with which it is possible**, or `-1` if no strength is enough.

Write the function `winchStrength(n, m, q, u, v, w, a, b)` (in Python and C: `winch_strength`) that returns the answers in order.
