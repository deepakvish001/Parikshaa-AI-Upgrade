`n` guests are waiting at a bus stand to go to a wedding. Each guest has an address code made of lowercase letters; codes that start the same way are close to each other.

Jeeps take **exactly `k` guests** each. You may fill any number of jeeps, each guest rides in at most one, and some guests may stay back for the next trip. A jeep scores the **length of the longest start shared by all `k` codes** in it (`0` if they differ at the first letter).

**Find the largest total score of all jeeps.**

Write the function `bestShare(k, codes)` (in Python and C: `best_share`) that returns this total.
