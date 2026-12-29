Find the fewest van trips that deliver all `n` parcels.

- Parcel `i` weighs `weight[i]` kilograms. Every parcel weighs at most `cap`.
- In one trip the van takes any group of parcels of total weight at most `cap`.
- You are given `m` pairs that must not travel together: the two parcels of a pair may never be in the **same trip**.

**Return the fewest trips.**

Write the function `fewestTrips(cap, weight, pairs)` (in Python and C: `fewest_trips`) that returns this number.
