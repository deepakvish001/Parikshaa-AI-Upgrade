For every knot `u`, find the smallest length `L ≥ 1` of a new rope string that makes the second player win.

- A net has `n` knots joined by `n - 1` ropes, all in one piece; knot `1` is tied to the roof.
- Two keepers move in turns. A move cuts one rope, and everything no longer connected to knot `1` falls away.
- The keeper with no rope to cut loses. Both play as well as possible.
- Before the game, a new string of `L` ropes, one below another with `L` new knots, is tied at knot `u`.

Each knot is a separate question on the original net.

Write the function `extraRope(n, edges)` (in Python and C: `extra_rope`). **Return the `n` answers for knots 1 to `n`: the smallest such `L`, or `-1` if no `L ≥ 1` works.**
