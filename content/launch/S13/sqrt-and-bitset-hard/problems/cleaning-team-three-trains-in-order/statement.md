`k` metro lines stop at the same platform of a big station. For each line you know the minutes of one day at which its trains come. All minutes are from `1` to `T`.

A cleaning team works on three trains, one after another. It gets down from a train of line `a` that comes at minute `x`. Then it needs a train of line `b` that comes at a minute `y` with `x ≤ y ≤ x + w`. After that it needs a train of line `c` that comes at a minute `z` with `y ≤ z ≤ y + v`. The team may let trains of line `b` or `c` pass and take a later one, as long as the waits stay inside these limits.

In each of `q` questions you get `a, b, c, w, v`. **Count the trains of line `a` from which the team can finish all three trains.**

Some of `a`, `b`, `c` may be the same line. Even the same train may serve twice, because a wait of `0` minutes is allowed.

Write the function `cleaningStarts(T, lines, questions)` (in Python and C: `cleaning_starts`) that returns the answers in order.
