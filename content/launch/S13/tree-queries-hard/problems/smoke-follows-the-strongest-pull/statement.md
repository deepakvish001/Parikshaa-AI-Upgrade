Find the cave where smoke stops, when it always moves to the child cave with the largest pull and the pulls keep changing.

- There are `n` caves. Cave `1` is at the mouth, and every other cave was dug from an older cave.
- The **part below** a cave `v` is `v` itself, all caves dug from it, all caves dug from those, and so on.
- Every cave has a **pull**, a whole number that may be below 0. At the start cave `i` has the pull `a_i`.
- Smoke in cave `v` moves only deeper: to the cave with the largest pull among those dug directly from `v`. On a tie it takes the smallest number. It moves on the same way, and stops at a cave from which no cave was dug.

Then `q` things happen:

- `1 u v x`: the pull of **every** cave on the route from `u` to `v`, both ends too, changes by `x`.
- `2 v x`: the pull of **every** cave in the part below `v` changes by `x`.
- `3 v`: a smoke stick is lit in cave `v`.

`x` can be above 0, below 0 or 0. The smoke is gone before the next line.

**For every line of kind `3`, return the cave in which the smoke stops.**

Write `smokeStops(n, p, a, ops)` (in Python and C: `smoke_stops`) that returns the answers in order.
