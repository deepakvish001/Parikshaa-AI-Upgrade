`n` mountain villages want to share one cable network. Village `i` has a connection fee `a[i]`. A cable between two villages `i` and `j` costs `a[i] + a[j]`.

A cable can be laid between any two different villages, **except** for `k` pairs that are separated by a deep gorge. Pair number `t` is made of the villages `x[t]` and `y[t]`, and no cable can join these two directly.

**Find the smallest total cost of cables such that all villages are connected,** possibly through other villages. If it cannot be done, return `-1`.

Write the function `cableCost(n, k, a, x, y)` (in Python and C: `cable_cost`). The value `a[0]` belongs to village 1.
