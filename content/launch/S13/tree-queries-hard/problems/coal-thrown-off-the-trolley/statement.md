A coal mine has `n` caves. Cave `1` is at the mouth, and every other cave was dug from an older cave, with a tunnel between the two. So there is exactly one route between any two caves.

Each cave has a post for the coal trolley. A post is either idle, or it has two numbers `a` and `c`. When a trolley stops at a post that is not idle, two things happen in this order:

1. `a` tonnes of coal are added to the trolley.
2. If the trolley now holds more than `c` tonnes, coal is thrown off until exactly `c` tonnes are left.

An idle post does nothing. At the start all posts are idle. Then `q` things happen, one after another:

- `1 u v a c`: every post on the route from `u` to `v`, both ends too, is set to the numbers `a` and `c`. Its old numbers are forgotten.
- `2 u v x`: a trolley with `x` tonnes starts at cave `u` and goes to cave `v`. It stops at every post on the route once, in order, at `u` first and at `v` last.

**For every trolley, find how many tonnes are thrown off it on the whole trip.** A trip does not change the posts.

Write the function `coalThrown(n, p, ops)` (in Python and C: `coal_thrown`) that returns the answers in order.
