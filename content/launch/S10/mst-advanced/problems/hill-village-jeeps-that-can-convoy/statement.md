Count the pairs of villages whose jeeps can reach each other on roads no steeper than their combined strength.

There are `n` villages and `m` two-way roads. Road `i` joins villages `u[i]` and `v[i]` and has steepness `w[i]`. Village `j` owns one jeep of strength `a[j]`.

The jeeps of two different villages `x` and `y` can **convoy** if there is a route from `x` to `y` on which every road has steepness at most `a[x] + a[y]`. The route may pass through any villages; their jeeps do not help.

**Return the number of pairs that can convoy.**

Write the function `convoyPairs(n, m, a, u, v, w)` (in Python and C: `convoy_pairs`). The value `a[0]` belongs to village 1.
