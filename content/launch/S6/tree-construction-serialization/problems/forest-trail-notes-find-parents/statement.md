A forest guide walks from the gate to many spots. At every spot there are at most two trails that go further: a **left** one and a **right** one.

The guide writes notes in this way. On reaching a spot she writes `1`. Then she writes everything about the left trail, and after that everything about the right trail. A trail that does not exist is written as a single `0`. The spots are numbered `1, 2, 3, ...` in the order in which their `1` is written.

**For every spot, find the spot from which its trail starts (its parent).** Spot `1` has no parent, so its answer is `0`.

Write the function `spotParents(notes)` (in Python and C: `spot_parents`) that returns the parents of spots `1, 2, ..., n`.
