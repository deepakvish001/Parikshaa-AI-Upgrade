Under range changes of current, report the total heat wasted by a range of sections.

A line has `n` sections. Section `i` has resistance `res[i]` and current `cur[i]`, and wastes `res[i] · cur[i]²`. A negative current flows the other way and wastes heat just the same.

There are `q` messages:

- `1 l r x`: the current of every section from `l` to `r` changes by `x` (`x` may be negative).
- `2 l r`: report the total heat wasted right now by sections `l` to `r`.

**Answer every message of type 2.**

Write the function `heatLoss(n, res, cur, ops)` (in Python and C: `heat_loss`) that returns the answers in order.
