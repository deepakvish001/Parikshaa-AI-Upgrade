Find the smallest total cost of cables that connect all villages, when some pairs cannot be joined.

There are `n` villages, and village `i` has a fee `a[i]`. A cable between villages `i` and `j` costs `a[i] + a[j]`.

A cable can be laid between any two different villages, **except** for `k` pairs. Pair `t` is made of villages `x[t]` and `y[t]`, and no cable can join these two directly.

**Return the smallest total cost such that all villages are connected,** possibly through other villages, or `-1` if it cannot be done.

Write the function `cableCost(n, k, a, x, y)` (in Python and C: `cable_cost`). The value `a[0]` belongs to village 1.
