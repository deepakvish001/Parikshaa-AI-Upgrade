For every query, find the largest heat at this minute among all caves on a tree path.

- There are `n` caves. Cave `1` is at the mouth, and every other cave has a tunnel to the older cave it was dug from, so there is exactly one route between any two caves.
- **Heat** is counted from a cave's normal temperature, so it can be negative.
- Every cave has a **speed**: its heat grows by this number every minute, and falls if the speed is negative.
- At minute `0` every cave has heat `0` and speed `0`.

Then `q` things happen. Line `j` happens exactly at minute `j`:

- `1 v r`: from now on the speed of cave `v` is `r`. Its heat at minute `j` does not jump; at minute `j + 1` it is `r` more than at minute `j`.
- `2 u v`: how hot is the walk from `u` to `v`?

**For every line of kind `2`, return the largest heat at minute `j` among all caves on the route from `u` to `v`**, with `u` and `v` too. Only the heat at this minute counts.

Write `hottestOnRoute(n, p, ops)` (in Python and C: `hottest_on_route`) that returns the answers in order.
