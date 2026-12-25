`n` mobile towers stand in a line along a highway. Tower `i` has to send `a_i` data packets every second.

A **stretch** of neighbouring towers (towers `l, l+1, ..., r`) can be run by one controller. The controller picks a bundle size `g`. Every tower in the stretch must be able to split its packets into bundles of exactly `g`, with nothing left over. Each tower also needs its own label inside a bundle, so `g` must be **at least the number of towers** in the stretch.

A stretch is **good** if such a `g` exists.

**Find the number of towers in the longest good stretch, and the number of good stretches in all.** Two stretches are different if `l` or `r` differ.

Write the function `sharedGroups(n, a)` (in Python and C: `shared_groups`) that returns these two values.
