A metro network has `n` stations. Station `1` is the city centre. Every other station `i` has one next station `parent_i` on the way to the centre.

Putting ad screens in station `i` costs `c_i`. There are `m` ad deals. Deal `(v, u, p)` pays `p` if **every** station on the way from `v` towards the centre up to `u` has screens, with `v` and `u` included. Station `u` always lies on the way from `v` to the centre, and `u = v` is possible. The screens of a station are paid once and serve all deals.

The **branch** of station `x` is `x` together with all stations whose way to the centre goes through `x`. The manager of this branch may put screens only in stations of the branch, so only deals with all their stations inside the branch can pay.

**For every station `x`, find the largest profit its manager can make: the payments of the finished deals minus the cost of the screens.** The managers plan separately, each one starts with no screens anywhere.

Write the function `bestBranches(n, parent, cost, deals)` (in Python and C: `best_branches`) that returns the `n` profits.
