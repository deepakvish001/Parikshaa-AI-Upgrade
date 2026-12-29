There are `n` actors and `K` call slots, numbered `1` to `K` in time order. **Choose a slot for every actor so that the total cost is as small as possible, and return that total.**

- Every actor gets exactly one slot, and a slot may have any number of actors.
- Giving actor `i` slot `t` costs `cost[i][t]`. The costs of an actor need not grow or fall with `t`.
- A pair `(u, v, w)` with slots `a` and `b` costs `w · |a - b|`.
- The same two actors may be listed more than once, and every entry counts.

Write the function `cheapestSchedule(cost, pairs)` (in Python and C: `cheapest_schedule`).
