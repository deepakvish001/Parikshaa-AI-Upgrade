Assign each parcel to the depot with the smallest squared distance, without running out of memory.

**Write `nearest_depot(parcels, depots)`.** `parcels` `int64` `(n, d)`, `depots` `int64` `(m, d)`:

$$D_{ij} = \sum_{k=1}^{d} (P_{ik} - Q_{jk})^2$$

$P_{ik}$ is number $k$ of parcel $i$, $Q_{jk}$ of depot $j$.

**Return two arrays of length `n`:** each parcel's depot number (from `0`) and the squared distance to it. Ties: the **smallest number**. Do not change the inputs.

A day can have 20000 parcels, 600 depots and `d = 8`. One `(n, m, d)` array would need about 768 MB, more than the 512 MB the judge gives, and a plain Python loop over all pairs is too slow.
