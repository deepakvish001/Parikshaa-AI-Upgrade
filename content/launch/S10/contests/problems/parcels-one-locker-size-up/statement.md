A courier hub has a wall of lockers in `k` sizes, numbered `1` (smallest) to `k` (largest). There are `parcels[i]` parcels of size `i` and `lockers[i]` empty lockers of size `i`.

One locker holds one parcel. A parcel of size `i` may go into a locker of size `i`, or into a locker **one size bigger** (`i + 1`), if there is such a size. It never goes into a smaller locker, and never two or more sizes up.

**Find the largest number of parcels that can be stored in the lockers at the same time.**

Write the function `maxStored(k, parcels, lockers)` (in Python and C: `max_stored`) that returns this number. In the function, both lists are indexed from `0`.
