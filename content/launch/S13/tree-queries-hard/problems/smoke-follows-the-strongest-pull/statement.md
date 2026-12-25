A mine has `n` caves. Cave `1` is at the mouth, and every other cave was dug from an older cave, with a tunnel between the two. The **part below** a cave `v` is `v` itself, all caves dug from it, all caves dug from those, and so on.

Fans give every cave a **pull**, a whole number that may also be below 0. Smoke in a cave `v` moves only deeper: it goes to the cave with the largest pull among the caves dug directly from `v`. If several of them have this largest pull, it takes the one with the smallest number. From there it moves on in the same way. When it comes to a cave from which no cave was dug, it stops there.

At the start cave `i` has the pull `a_i`. Then `q` things happen, one after another:

- `1 u v x`: the pull of **every** cave on the route from `u` to `v`, both ends too, changes by `x`.
- `2 v x`: the pull of **every** cave in the part below `v` changes by `x`.
- `3 v`: the safety officer lights a smoke stick in cave `v`.

Here `x` can be above 0, below 0 or 0. The smoke is gone before the next line.

**For every line of kind `3`, find the cave in which the smoke stops.**

Write the function `smokeStops(n, p, a, ops)` (in Python and C: `smoke_stops`) that returns the answers in order.
