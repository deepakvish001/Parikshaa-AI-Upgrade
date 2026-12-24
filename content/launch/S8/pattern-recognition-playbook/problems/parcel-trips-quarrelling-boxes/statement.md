A phone shop sends `n` parcels with one delivery boy. Parcel `i` weighs `w[i]` grams. On one trip his bag can hold parcels of total weight at most `W`.

There are also `k` **bad pairs**. A bad pair `(x, y)` means parcels `x` and `y` must never travel on the same trip (one has a magnet, the other has a memory card, for example).

Every parcel must be delivered, and a trip can carry any number of parcels that fit.

**Find the smallest number of trips.** Every parcel is at most `W`, so an answer always exists.

Write the function `fewestTrips(W, w, x, y)` (in Python and C: `fewest_trips`) that returns it. Parcels are numbered from 1.
