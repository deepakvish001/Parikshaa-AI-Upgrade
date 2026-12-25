There are `n` hill villages and `m` two-way roads. Road `i` joins villages `u[i]` and `v[i]` and has steepness `w[i]`. Each village owns one jeep, and the jeep of village `j` has strength `a[j]`.

The jeeps of two different villages `x` and `y` can **convoy** if there is a route from `x` to `y` on which every road has steepness at most `a[x] + a[y]`. The route may pass through any villages; the jeeps of those villages do not help.

**Count the pairs of villages whose jeeps can convoy.**

Write the function `convoyPairs(n, m, a, u, v, w)` (in Python and C: `convoy_pairs`) that returns the count. The value `a[0]` belongs to village 1.
