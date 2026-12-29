**For each question `a, b, c, w, v`, count the trains of line `a` from which all three trains can be done.** `k` lines stop at one platform; you know each line's train minutes, all from `1` to `T`.

The team gets down from a train of line `a` at minute `x`. It then needs a train of line `b` at minute `y`, `x ≤ y ≤ x + w`, then one of line `c` at minute `z`, `y ≤ z ≤ y + v`. It may let trains of `b` or `c` pass and take later ones within these limits.

Some of `a`, `b`, `c` may be the same line, and even one train may serve twice, since a wait of `0` is allowed.

Write `cleaningStarts(T, lines, questions)` (in Python and C: `cleaning_starts`) that returns the answers to the `q` questions in order.
