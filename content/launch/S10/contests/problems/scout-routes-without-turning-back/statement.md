A scout ground has `n` posts and `m` two-way trails. Each trail joins two different posts, and no two posts have more than one trail between them.

A scout starts at post `s` and walks along exactly `T` trails. There is one rule: the scout **must not walk back along the trail just used**. So after going from `x` to `y`, the next step cannot go from `y` to `x`. Using that trail again later is allowed.

**Count the different routes of exactly `T` trails that start at `s` and end at `t`**, modulo `1000000007`. Two routes are different if their sequences of posts differ.

Write the function `countRoutes(n, trails, s, t, T)` (in Python and C: `count_routes`) that returns the count.
