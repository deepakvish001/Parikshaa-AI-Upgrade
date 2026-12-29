Count the pairs of parcels from different senders whose total weight is a multiple of `k`. Parcel `i` weighs `w[i]` grams and was booked by sender `s[i]`.

A crate holds **two parcels**. Their total weight must be an exact multiple of `k`, and they must come from **different senders**.

**Count the pairs of parcels that can share a crate.** A pair is two different parcels `i < j`; the order inside the crate does not matter. Every pair is counted on its own, so one parcel may be part of many pairs.

Write the function `cratePairs(k, w, s)` (in Python and C: `crate_pairs`) that returns the count.
