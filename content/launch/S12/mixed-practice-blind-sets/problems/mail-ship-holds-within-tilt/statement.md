A mail ship has a left hold and a right hold. `n` parcels wait on the quay, and they are loaded **one by one in the given order**. Parcel `i` weighs `w[i]`, and each parcel goes into one of the two holds.

The **tilt** is the total weight in the left hold minus the total weight in the right hold. The captain has two rules:

- after **every** parcel, the tilt must lie between `-B` and `B`;
- after the last parcel, the tilt must lie between `-T` and `T`.

**Count the ways to choose a hold for every parcel so that both rules hold.** Two ways are different if some parcel goes into a different hold.

Write the function `safeLoadings(n, w, B, T)` (in Python and C: `safe_loadings`) that returns this count.
