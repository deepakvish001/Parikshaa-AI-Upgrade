Hemraj carries mail in the hills. There are `n` villages and `m` two-way roads. Two villages may be joined by more than one road. Every morning he walks from village `s` to village `t`, by any route he likes.

A road is **compulsory** if every possible route from `s` to `t` uses it.

**Find all compulsory roads, in the order in which Hemraj walks over them.** Roads are numbered `1` to `m` in the order they are given. If there is no route from `s` to `t` at all, the answer is just `-1`.

Write the function `mustCross(n, s, t, roads)` (in Python and C: `must_cross`). It returns the list of road numbers, or a list with the single number `-1` when there is no route.
