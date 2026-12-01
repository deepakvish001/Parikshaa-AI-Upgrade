At the Itarsi shunting yard, a rake of `n` coaches stands on one line. The coaches are numbered `1` to `n`. Coach `h` is coupled next to the engine, and for every coach `i`, `next[i]` is the coach coupled right behind coach `i`, or `0` if coach `i` is at the far end.

The yard master, Pandey ji, sends `q` orders over the radio, one after another. Each order has two **positions** `l` and `r`, counted from the engine end starting at `1`. The order means: take the coaches at positions `l` to `r` round the turning triangle, so that they come back in the **opposite order**. The coaches before position `l` and after position `r` do not move.

Every order works on the rake **as the earlier orders left it**. For example, the rake `3 1 6 2 5 4` with the orders `2 4` and then `1 3` becomes `3 2 6 1 5 4` and then `6 2 3 1 5 4`.

**Print the coach numbers from the engine end after all the orders.**

Write a function `flipStretch(nxt, n, head, l, r)` (in Python and C: `flip_stretch`) that carries out one order **by changing the links** and returns the coach that is now next to the engine. Call it once for every order. The array `nxt` has one spare slot, `nxt[n + 1]`, which you may use as a **dummy** node in front of the head. You may build real nodes with pointers or references instead, or use the array `nxt` as the input gives it, where `0` plays the role of `nullptr` / `null`.

> **Note:** The rake can have `5 · 10^4` coaches and there can be `3 · 10^4` orders. Rebuilding the whole rake for every order is too slow. The sum of `r` over all orders is at most `2 · 10^6`, so the work for one order must depend on `r`, not on `n`.
