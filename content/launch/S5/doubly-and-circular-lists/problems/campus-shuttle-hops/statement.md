The campus of a big college has a ring road with `n` shuttle stops, numbered `1` to `n`. The stops are not in number order around the ring. Each stop `p` has a board with a code `code[p]`, and `next[p]` tells you which stop comes right after it. Following `next` from any stop goes around all the stops and comes back, like a **circular linked list**.

At exam time the college runs an **express shuttle**. It skips stops: from where it is, it goes `s` stops ahead (following `next` `s` times) and halts there. A ride starts at stop `a` and makes `t` such halts.

You get `q` rides. **For each ride, print the code of the stop where the shuttle makes its last halt.** If the ride goes around a whole number of times, it ends where it started.

Write a function `findStops(n, code, next, queries)` (in Python and C: `find_stops`) that gets the circle and the rides `(a, s, t)` and returns the code of the end stop of each ride. You may build real nodes or use the arrays directly; `next[p]` plays the role of the pointer.

> **Note:** `s` and `t` can each be `10^9`. Walking every hop is far too slow, and `s · t` can reach `10^18`, which does not fit in a 32-bit integer.
