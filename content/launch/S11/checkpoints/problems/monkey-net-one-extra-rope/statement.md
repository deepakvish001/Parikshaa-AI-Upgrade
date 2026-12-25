The monkey house of a city zoo has a rope net. It has `n` knots joined by `n - 1` ropes, all in one piece, and knot `1` is tied to the roof.

Two keepers play a game while they take the net down. They move in turns. On a turn, a keeper cuts one rope. Everything that is no longer connected to knot `1` falls and is gone. The keeper who has no rope to cut loses. Both play as well as possible.

Before the game, the head keeper picks one knot `u` and ties a new string of `L ≥ 1` ropes there: `L` ropes one below another, with `L` new knots. She wants the keeper who moves **second** to win.

**For every knot `u` from 1 to `n`, find the length `L` that does this.** If several lengths work, give the smallest. If no length `L ≥ 1` works, give `-1`. Each knot is a separate question on the original net.

Write the function `extraRope(n, edges)` (in Python and C: `extra_rope`) that returns the `n` answers.
