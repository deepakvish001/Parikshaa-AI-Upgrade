For every trolley trip on a tree path, find how many tonnes of coal are thrown off.

- There are `n` caves. Cave `1` is at the mouth, and every other cave has a tunnel to the older cave it was dug from, so there is exactly one route between any two caves.
- Each cave has a post. A post is idle, or has two numbers `a` and `c`. When a trolley stops at a post that is not idle, in this order:

1. `a` tonnes of coal are added to the trolley.
2. If it now holds more than `c` tonnes, coal is thrown off until exactly `c` tonnes are left.

An idle post does nothing. At the start all posts are idle. Then `q` things happen:

- `1 u v a c`: every post on the route from `u` to `v`, both ends too, is set to `a` and `c`. Its old numbers are forgotten.
- `2 u v x`: a trolley with `x` tonnes goes from cave `u` to cave `v`. It stops at every post on the route once, in order, at `u` first and at `v` last.

**Return the tonnes thrown off on each whole trip.** A trip does not change the posts.

Write `coalThrown(n, p, ops)` (in Python and C: `coal_thrown`) that returns the answers in order.
