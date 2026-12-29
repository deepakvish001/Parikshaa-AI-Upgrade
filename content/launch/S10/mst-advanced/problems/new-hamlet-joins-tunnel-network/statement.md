For each offer, find the smallest total yearly cost that connects all villages and the new hamlet.

`n` villages are joined by `n - 1` tunnels, with exactly one way between any two. Tunnel `i` joins `u[i]` and `v[i]` and costs `w[i]` a year to keep open.

There are `q` **separate** offers. Offer `j` lists `k[j]` possible new tunnels: each goes from the new hamlet to an old village `a` and costs `c` a year.

For one offer you may keep open any set of the old tunnels and the ones in that offer. All `n` villages **and the hamlet** must be connected. Old tunnels may be closed if a better way exists.

**Return the smallest total yearly cost for each offer.** Every offer starts again from the old `n - 1` tunnels.

Write the function `joinCosts(n, q, u, v, w, k, a, c)` (in Python and C: `join_costs`) that returns the `q` answers. The lists `a` and `c` hold the new tunnels of all offers one after another: the first `k[0]` entries are offer 1, the next `k[1]` are offer 2, and so on.
