For each road, count how many other roads become lifelines when that road alone is closed.

- There are `n` villages and `m` two-way roads. Two villages may have more than one road. The map may be in several pieces.
- A road is a **lifeline** if closing it alone leaves two villages, which had a route before, with no route.
- Some roads that are **not** lifelines now may become lifelines while road `i` is closed.

**For every road `i`, find how many other roads newly become lifelines when only road `i` is closed.** Each question is asked separately on the full map.

Write the function `newLifelines(n, roads)` (in Python and C: `new_lifelines`) that returns `m` counts, in road order.
