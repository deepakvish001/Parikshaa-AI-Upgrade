A rake of `n` coaches is a linked list starting next to the engine. There are `q` orders, each with two positions `l` and `r` counted from the engine end, from `1`. An order **reverses** the coaches at positions `l` to `r`. Every order works on the rake as the earlier ones left it. **Print the coach numbers from the engine end after all the orders.**

For example, `3 1 6 2 5 4` with orders `2 4` then `1 3` becomes `3 2 6 1 5 4`, then `6 2 3 1 5 4`.

Coaches are numbered `1` to `n`. `h` is next to the engine, and `next[i]` is behind `i`, or `0` if `i` is at the far end.

Write a function `flipStretch(nxt, n, head, l, r)` (in Python and C: `flip_stretch`) that does one order **by changing the links** and returns the coach now next to the engine. Call it once per order. `nxt` has one spare slot, `nxt[n + 1]`, which you may use as a **dummy** node in front of the head. You may build real nodes instead, or use `nxt` as given, where `0` plays the role of `nullptr` / `null`.

> **Note:** There can be `5 · 10^4` coaches and `3 · 10^4` orders, so rebuilding the whole rake per order is too slow. The sum of `r` over all orders is at most `2 · 10^6`: the work for one order must depend on `r`, not on `n`.
