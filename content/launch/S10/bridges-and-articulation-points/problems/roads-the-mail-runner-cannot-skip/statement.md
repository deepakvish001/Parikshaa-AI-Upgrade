Find the roads that every route from village `s` to village `t` must use, in walking order.

- There are `n` villages and `m` two-way roads, numbered `1` to `m` in the given order. Two villages may have more than one road.
- A road is **compulsory** if every possible route from `s` to `t` uses it.

**List all compulsory roads in the order they are walked.** If there is no route from `s` to `t`, the answer is just `-1`.

Write the function `mustCross(n, s, t, roads)` (in Python and C: `must_cross`). It returns the list of road numbers, or a list with the single number `-1` when there is no route.
