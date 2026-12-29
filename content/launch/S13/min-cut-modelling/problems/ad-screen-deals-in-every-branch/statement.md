**For every station `x`, find the largest profit its branch manager can make: payments of finished deals minus screen costs.** There are `n` stations in a tree with centre `1`; every other station `i` has a next station `parent_i` towards the centre.

Screens in station `i` cost `c_i`. There are `m` deals. Deal `(v, u, p)` pays `p` if **every** station on the way from `v` up to `u` (both included) has screens. `u` is on the way from `v` to the centre, and `u = v` is possible. A station's screens are paid once and serve all deals.

The **branch** of `x` is `x` plus all stations whose way to the centre goes through `x`. Its manager places screens only in the branch, so only deals fully inside it can pay. Managers plan separately, each starting with no screens.

Write `bestBranches(n, parent, cost, deals)` (in Python and C: `best_branches`) that returns the `n` profits.
