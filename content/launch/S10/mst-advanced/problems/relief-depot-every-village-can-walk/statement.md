Before winter, a district places relief depots in mountain villages. There are `n` villages and `m` two-way paths. Path `i` joins villages `u[i]` and `v[i]` and has difficulty `w[i]`.

The people of village `j` can walk only on paths with difficulty at most `s[j]`. They are **served** if some village they can reach in this way, possibly their own, has a depot. Building a depot in village `j` costs `c[j]`.

**Find the smallest total cost of depots such that every village is served.**

Write the function `depotCost(n, m, s, c, u, v, w)` (in Python and C: `depot_cost`) that returns this cost. The values `s[0]` and `c[0]` belong to village 1.
