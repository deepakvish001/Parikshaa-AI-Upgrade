Answer how many kg of dust lie on a tree path, while drilling adds dust **beside** other paths.

- There are `n` caves. Cave `1` is at the mouth, and every other cave has a tunnel to the older cave it was dug from, so there is exactly one route between any two caves.
- At the start no cave has any dust.

Then `q` things happen, one after another:

- `1 u v x`: a team drills in all caves on the route from `u` to `v`, both ends too. No new dust falls in these caves. But **every cave that is not on the route and is joined by a tunnel to a cave on the route** gets `x` kg of new dust.
- `2 u v`: how many kg of dust lie in all the caves on the route from `u` to `v`, both ends together?

Drilling never removes old dust, and a question does not remove dust either.

**Return the answer to every question.**

Write `dustOnRoute(n, p, ops)` (in Python and C: `dust_on_route`) that returns the answers in order.
