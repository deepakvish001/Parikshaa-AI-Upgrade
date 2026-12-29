**Count the ways to choose a hold for every parcel so that both tilt rules hold.** Two ways are different if some parcel goes into a different hold.

- A ship has a left hold and a right hold. `n` parcels are loaded **one by one in the given order**.
- Parcel `i` weighs `w[i]` and goes into one of the two holds.
- The **tilt** is the total weight in the left hold minus the total weight in the right hold.
- After **every** parcel, the tilt must lie between `-B` and `B`.
- After the last parcel, the tilt must lie between `-T` and `T`.

Write the function `safeLoadings(n, w, B, T)` (in Python and C: `safe_loadings`) that returns this count.
