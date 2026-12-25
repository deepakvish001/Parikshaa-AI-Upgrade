A drama troupe has `n` actors and `K` call slots in a day, numbered `1` to `K` in time order. Every actor gets exactly one slot, and a slot may have any number of actors. Giving actor `i` slot `t` costs `cost[i][t]`, for example for a lost tuition class. The costs of an actor need not grow or fall with `t`.

Some pairs of actors share scenes. A pair `(u, v, w)` with slots `a` and `b` costs `w · |a - b|`, because the earlier one sits idle. The same two actors may be listed more than once, and every entry counts.

**Choose a slot for every actor so that the total cost is as small as possible, and return that total.**

Write the function `cheapestSchedule(cost, pairs)` (in Python and C: `cheapest_schedule`).
