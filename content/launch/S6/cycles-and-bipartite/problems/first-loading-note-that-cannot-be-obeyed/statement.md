A courier has `n` parcels and two vans. Every parcel goes into one of the vans. The office sends `m` notes, one after another. A note `x y S` says parcels `x` and `y` must be in the **same** van. A note `x y D` says they must be in **different** vans.

**Find the number of the first note that cannot be obeyed together with all the notes before it.** Notes are numbered from 1. If all `m` notes can be obeyed together, the answer is `0`.

Write the function `firstBadNote(n, notes)` (in Python and C: `first_bad_note`) that returns it.
