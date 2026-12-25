A courier depot in Nagpur packs **two parcels** into one crate. Parcel `i` weighs `w[i]` grams and was booked by sender `s[i]`.

The depot's billing scale accepts a crate only if the total weight of its two parcels is an exact multiple of `k`. Insurance rules add one more condition: the two parcels must come from **different senders**.

**Count the pairs of parcels that can share a crate.** A pair is two different parcels `i < j`; the order inside the crate does not matter. Every pair is counted on its own: the crates are not packed all at once, so one parcel may be part of many pairs.

Write the function `cratePairs(k, w, s)` (in Python and C: `crate_pairs`) that returns the count.
