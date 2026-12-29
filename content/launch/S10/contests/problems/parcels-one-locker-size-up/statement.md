Store as many parcels as possible in the empty lockers.

- There are `k` sizes, numbered `1` (smallest) to `k` (largest).
- There are `parcels[i]` parcels and `lockers[i]` empty lockers of size `i`.
- One locker holds one parcel.
- A parcel of size `i` may go into a locker of size `i`, or **one size bigger** (`i + 1`) if there is one. Never smaller, and never two or more sizes up.

**Find the largest number of parcels that can be stored at the same time.**

Write the function `maxStored(k, parcels, lockers)` (in Python and C: `max_stored`) that returns this number. In the function, both lists are indexed from `0`.
