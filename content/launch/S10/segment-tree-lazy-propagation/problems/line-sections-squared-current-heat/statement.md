A power line has `n` sections in a row. Section `i` has resistance `res[i]` and carries current `cur[i]`. The heat it wastes is `res[i] · cur[i]²`. A negative current flows the other way and wastes heat just the same.

The control room sends `q` messages:

- `1 l r x`: the current of every section from `l` to `r` changes by `x` (`x` may be negative).
- `2 l r`: report the total heat wasted right now by sections `l` to `r`.

**Answer every message of type 2.**

Write the function `heatLoss(n, res, cur, ops)` (in Python and C: `heat_loss`) that returns the answers in order.
