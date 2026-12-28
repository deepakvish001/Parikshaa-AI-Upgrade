Next interview; please build this one from nothing. A village has `n` houses and `k` ration vans. Every morning each house goes to its nearest van, and every evening each van moves to the middle of the houses that came to it. We want to know where the vans end up. A house is a point with `d` numbers, because besides the place on the map we may add things like the size of the family.

One round goes like this:

1. **Choose.** Each house picks the van with the smallest squared distance $\|x - c\|^2$, the sum of the squared differences. Any van whose squared distance is at most $10^{-7}$ above the smallest counts as equally near, and among those the house takes the smallest van number.
2. **Check.** If this is not the first round and every house picked the same van as in the round before, stop here. This round counts, but the vans do not move in it.
3. **Move.** Each van moves to the mean of the houses that picked it. A van that nobody picked stays where it is.

Also stop when `limit` rounds are done.

**Write `settle_vans(houses, starts, limit)`.** `houses` is a float array of shape `(n, d)` and `starts` one of shape `(k, d)`. Return four things: the van number of each house as picked in the last round, the final places of the vans (shape `(k, d)`), the number of rounds, and the **spread**: the average over all houses of the squared distance to the **final** place of the van they picked. Do not change the inputs.

The program around your function reads the cases and prints the results.
