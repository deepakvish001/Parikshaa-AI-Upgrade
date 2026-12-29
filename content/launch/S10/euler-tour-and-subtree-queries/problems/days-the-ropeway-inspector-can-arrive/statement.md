Find every day on which station `v` can be checked.

- `n` stations form a tree. Station `1` is the base; every other station `u` is joined to `parent[u]`.
- One new station is checked each day, station `1` on day 1.
- **Once the inspector steps into a branch, every station of that branch is checked before any station outside it.** At every station she may choose which unchecked branch to enter first. Walking back costs no day.

With two branches at the base, she does one completely and then the other, in either order.

**Find every day number on which station `v` can be checked**, over all orders she may choose.

Write the function `arrivalDays(n, parent, v)` (in Python and C: `arrival_days`) that returns these day numbers in increasing order.
