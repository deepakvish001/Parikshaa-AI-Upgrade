`n` yards are joined by `n − 1` roads, so there is exactly one route between any two. Yard `w` has two numbers, `a[w]` and `h[w]`.

A truck with some bricks passes yards. At every yard `w`, including the first and last of its trip, in this order:

1. `a[w]` bricks are loaded. If `a[w]` is negative, `−a[w]` bricks are unloaded, or all if the truck has fewer.
2. If the truck now has more than `h[w]` bricks, the extra are left there.

`q` operations follow:

- `1 w x y`: from now on, `a[w] = x` and `h[w] = y`.
- `2 u v t`: a truck drives from `u` to `v`. **Find the smallest number of bricks it can start with so that it has at least `t` bricks after yard `v`.** Answer `-1` if no starting number works.

Write the function `answerTrips(n, a, h, roads, ops)` (in Python and C: `answer_trips`) that returns the answers of the type 2 operations in order.
