A parcel company describes each parcel by `d` whole numbers (place, weight, size and so on) and each depot by the same `d` numbers. A parcel goes to the depot with the smallest **squared distance**:

$$D_{ij} = \sum_{k=1}^{d} (P_{ik} - Q_{jk})^2$$

Here $P_{ik}$ is number $k$ of parcel $i$ and $Q_{jk}$ is number $k$ of depot $j$.

**Write `nearest_depot(parcels, depots)`.** `parcels` is an `int64` array of shape `(n, d)` and `depots` an `int64` array of shape `(m, d)`. Return two arrays of length `n`: the depot number of each parcel, counted from `0`, and the squared distance to it. If several depots are equally close, take the **smallest number**. Do not change the inputs.

A day can have 20000 parcels, 600 depots and `d = 8`. One array of shape `(n, m, d)` would then need about 768 MB, more than the 512 MB the judge gives, and a plain Python loop over all pairs is too slow.

The program around your function reads the cases and prints the results.
