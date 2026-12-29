Count the walks of exactly `T` steps from `s` to `t` that never go straight back.

- There are `n` posts and `m` two-way trails. Each trail joins two different posts, and no two posts have more than one trail between them.
- A scout starts at post `s` and walks exactly `T` trails.
- The scout **must not walk back along the trail just used**: after going from `x` to `y`, the next step cannot go from `y` to `x`. Using that trail again later is allowed.

**Count the different routes that end at `t`, modulo `1000000007`.** Routes are different if their sequences of posts differ.

Write the function `countRoutes(n, trails, s, t, T)` (in Python and C: `count_routes`) that returns the count.
