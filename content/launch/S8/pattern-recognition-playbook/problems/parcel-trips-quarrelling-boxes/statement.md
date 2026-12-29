**Find the smallest number of trips needed to deliver all `n` parcels.**

- Parcel `i` weighs `w[i]` grams. On one trip the bag can hold parcels of total weight at most `W`.
- There are `k` **bad pairs**. A bad pair `(x, y)` means parcels `x` and `y` must never travel on the same trip.
- Every parcel must be delivered, and a trip can carry any number of parcels that fit.
- Every parcel is at most `W`, so an answer always exists.

Write the function `fewestTrips(W, w, x, y)` (in Python and C: `fewest_trips`) that returns it. Parcels are numbered from 1.
