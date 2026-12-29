There are `a` actors and `b` costumes. You are given `k` pairs `(x, y)`: costume `y` fits actor `x`. Every actor needs their own costume.

Some costumes may be lost, and nobody knows which ones.

**Find the largest number `t` such that, whichever `t` costumes are lost, all actors can still be dressed.** If the actors cannot all be dressed even with every costume, the answer is `-1`.

Write the function `safeLosses(a, b, pairs)` (in Python and C: `safe_losses`) that returns `t`.
