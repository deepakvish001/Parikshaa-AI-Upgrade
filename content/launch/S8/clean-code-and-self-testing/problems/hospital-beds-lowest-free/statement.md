Give each arriving patient the lowest-numbered free bed, using a waiting line when all are full.

A ward has `k` beds numbered `1` to `k`, all empty at first. Events happen one after another:

- `A p` : patient `p` arrives and takes the **lowest-numbered free bed**. If no bed is free, they join the waiting line.
- `L p` : patient `p` leaves. A patient in a bed frees it, and the first patient in the waiting line takes that bed at once. A patient who is still waiting simply leaves the line.

Each patient arrives at most once and leaves at most once, and only after arriving.

**For every arrival, in the order of the arrivals, return the bed that patient got, or `0` if they never got one.**

Write the function `assignBeds(k, kinds, ids)` (in Python and C: `assign_beds`) that returns these numbers.
