A rake of `n` coaches numbered `1` to `n` is a linked list. `h` is the coach right behind the engine, and `next[i]` is the coach behind `i`, or `0` if `i` is last. You get `q` orders; the `k`-th adds coach `n + k`. Each order is a number `x`:

- if `x ≥ 1`, couple the new coach **right behind coach `x`**;
- if `x = 0`, couple it **right behind the engine**, in front of the current first coach.

Coach `x` is always already in the rake: an original one or an earlier extra one.

**After all `q` orders, print the coach numbers from the engine to the end.**

Write a function `insertAfter(nxt, head, x, c)` (in Python and C: `insert_after`) that couples coach `c` as order `x` says and returns the first coach after the change. You may build real nodes, or keep the links in `nxt` as given, where an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** Change the two links in the right order: first the new coach takes over the coach behind `x`, then `x` points to the new coach. The other order loses the rest of the rake.
