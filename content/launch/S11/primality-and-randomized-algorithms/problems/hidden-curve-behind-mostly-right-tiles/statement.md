A tile maker writes a number on every tile of a long wall. He wanted a simple rule: the tile at position `x` should carry `(a·x² + b·x + c) mod P`, where `P = 1000000007` and `a`, `b`, `c` are whole numbers from `0` to `P - 1`.

The layers were careless. You read `n` tiles at different positions, and some numbers are wrong. What you do know: **at least `floor(n / 2) + 2` of the `n` tiles follow the rule.** The wrong tiles can be anything. They may even follow another rule of the same kind, and they can stand anywhere in your list.

**Find `a`, `b` and `c`.** Exactly one triple fits that many tiles.

Write the function `findRule(points)` (in Python and C: `find_rule`).
