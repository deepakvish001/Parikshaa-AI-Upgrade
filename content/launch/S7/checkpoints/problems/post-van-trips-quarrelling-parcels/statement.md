A post office has `n` parcels, and parcel `i` weighs `weight[i]` kilograms. One van carries them to the town. In one trip the van takes any group of parcels whose total weight is at most `cap`.

Some parcels must not travel together, for example magnets and compasses. You are given `m` such pairs: the two parcels of a pair may never be in the **same trip**.

**Find the fewest trips that deliver every parcel.** Every parcel weighs at most `cap`, so it is always possible.

Write the function `fewestTrips(cap, weight, pairs)` (in Python and C: `fewest_trips`) that returns this number.
