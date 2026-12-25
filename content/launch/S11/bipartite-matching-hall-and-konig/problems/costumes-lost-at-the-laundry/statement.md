A drama troupe has `a` actors and `b` costumes. You are given `k` pairs `(x, y)`: costume `y` fits actor `x`. On show day every actor needs his own costume.

Before the show all costumes go to the laundry. Some may not come back, and nobody knows which ones.

**Find the largest number `t` such that, whichever `t` costumes are lost, all actors can still be dressed.** If the actors cannot all be dressed even with every costume, the answer is `-1`.

Write the function `safeLosses(a, b, pairs)` (in Python and C: `safe_losses`) that returns `t`.
