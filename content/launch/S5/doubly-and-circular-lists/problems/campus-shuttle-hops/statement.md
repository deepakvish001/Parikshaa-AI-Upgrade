For each ride on a circular route, find the code of the last stop where the shuttle halts.

`n` stops, numbered `1` to `n`, form a ring, not in number order. Stop `p` has code `code[p]`, and `next[p]` is the stop right after it, like a **circular linked list**.

A ride starts at stop `a`; the shuttle goes `s` stops ahead and halts, and does this `t` times.

**For each of `q` rides, print the code of the stop of the last halt.**

Write `findStops(n, code, next, queries)` (in Python and C: `find_stops`) with rides `(a, s, t)`, returning the end codes. You may build nodes or use the arrays.

> **Note:** `s` and `t` can each be `10^9`: walking every hop is too slow, and `s · t` can be `10^18`, too big for 32 bits.
