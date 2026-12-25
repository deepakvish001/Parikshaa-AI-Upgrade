A brick contractor has `n` yards joined by `n − 1` roads, so there is exactly one route between any two yards. Yard `w` has two numbers, `a[w]` and `h[w]`.

A truck carries some bricks. Every time it passes a yard `w`, including the first and the last yard of its trip, two things happen in this order:

1. `a[w]` bricks are loaded. If `a[w]` is negative, `−a[w]` bricks are unloaded instead, or all of them if the truck has fewer.
2. If the truck now has more than `h[w]` bricks, the extra bricks are left in that yard.

You get `q` operations in order:

- `1 w x y`: from now on, `a[w] = x` and `h[w] = y`.
- `2 u v t`: a truck drives from yard `u` to yard `v`. **Find the smallest number of bricks it can start with so that it has at least `t` bricks after yard `v`.** The answer is `-1` if no starting number works.

Write the function `answerTrips(n, a, h, roads, ops)` (in Python and C: `answer_trips`) that returns the answers of the operations of type 2 in order.
