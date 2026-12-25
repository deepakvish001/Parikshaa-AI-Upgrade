A mine has `n` caves. Cave `1` is at the mouth, and every other cave was dug from an older cave, with a tunnel between the two. So there is exactly one route between any two caves. At the start no cave has any dust.

`q` things happen, one after another:

- `1 u v x`: a team drills in all caves on the route from `u` to `v`, both ends too. The team seals these caves well, so no new dust falls in them. But **every cave that is not on the route and is joined by a tunnel to a cave on the route** gets `x` kg of new dust.
- `2 u v`: a cleaner asks how many kg of dust lie in the caves on the route from `u` to `v`, both ends together.

Drilling never removes old dust, and a question does not remove dust either.

**Answer every question of the cleaner.**

Write the function `dustOnRoute(n, p, ops)` (in Python and C: `dust_on_route`) that returns the answers in order.
