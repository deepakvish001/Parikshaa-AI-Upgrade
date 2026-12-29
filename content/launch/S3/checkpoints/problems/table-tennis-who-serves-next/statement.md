The score is `a : b` (player `A` has `a`, player `B` has `b`). **Who serves the next point?** Answer `t` such scores.

The serving rule:

- `A` serves first.
- While the game is normal, the serve moves to the other player after every `k` points played (points of both players counted together).
- Once **both** have at least `m` points, the serve moves after **every** point.
- `2m` is always a multiple of `k`, so at the score `m : m` a block of `k` points has just ended.

Write the function `serverNext(k, m, a, b)` (in Python and C: `server_next`) that returns the letter `A` or `B`.
