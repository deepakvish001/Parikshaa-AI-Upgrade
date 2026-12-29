**Find the largest total score of all jeeps.**

- `n` guests each have an address code of lowercase letters.
- Jeeps take **exactly `k` guests** each. You may fill any number of jeeps, each guest rides in at most one, and some guests may stay back.
- A jeep scores the **length of the longest start shared by all `k` codes** in it (`0` if they differ at the first letter).

Write `bestShare(k, codes)` (in Python and C: `best_share`) that returns this total.
