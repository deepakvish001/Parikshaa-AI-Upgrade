Find the longest and the number of **good** stretches of towers.

`n` towers stand in a line. Tower `i` sends `a_i` data packets every second.

A stretch of neighbouring towers `l, l+1, ..., r` is **good** if there is a bundle size `g` such that:

- every tower in the stretch can split its packets into bundles of exactly `g`, with nothing left over;
- `g` is **at least the number of towers** in the stretch.

**Find the number of towers in the longest good stretch, and the number of good stretches in all.** Stretches differ if `l` or `r` differ.

Write the function `sharedGroups(n, a)` (in Python and C: `shared_groups`) that returns these two values.
