Cluster `n` houses into `k` groups (ration vans) with k-means, from given starting points.

**Write `settle_vans(houses, starts, limit)`.** `houses` `(n, d)`, `starts` `(k, d)`, both floats. One round:

1. **Choose.** Each house picks the van with the smallest squared distance $\|x - c\|^2$. Vans at most $10^{-7}$ above the smallest are equally near; take the smallest van number.
2. **Check.** If this is not the first round and every house picked the same van as in the round before, stop. This round counts, but vans do not move in it.
3. **Move.** Each van moves to the mean of its houses. A van nobody picked stays.

Also stop when `limit` rounds are done.

**Return four things:** each house's van number as picked in the last round; the final van places `(k, d)`; the number of rounds; and the **spread**: the average over houses of the squared distance to the **final** place of the van they picked. Do not change the inputs.
