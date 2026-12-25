`n` mountain villages are joined by `n - 1` tunnels, and there is exactly one way between any two villages. Tunnel `i` joins villages `u[i]` and `v[i]`, and keeping it open costs `w[i]` a year.

A new hamlet wants to join. A surveyor brings `q` **separate** offers. Offer `j` lists `k[j]` possible new tunnels: each goes from the new hamlet to an old village `a` and costs `c` a year.

For one offer, the district may keep open any set of tunnels out of the old ones and the ones in that offer. All `n` villages **and the new hamlet** must be connected. Old tunnels may be closed if a better way exists.

**For each offer, find the smallest total yearly cost.** The offers do not affect each other: every offer starts again from the old `n - 1` tunnels.

Write the function `joinCosts(n, q, u, v, w, k, a, c)` (in Python and C: `join_costs`) that returns the `q` answers. The lists `a` and `c` hold the new tunnels of all offers one after another: the first `k[0]` entries are offer 1, the next `k[1]` are offer 2, and so on.
