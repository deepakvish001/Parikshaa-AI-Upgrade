From a guide's notes about a binary tree of trails, find the parent of every spot.

At every spot there are at most a **left** and a **right** trail going further. The notes are written like this:

- On reaching a spot she writes `1`.
- Then she writes everything about the left trail, and after that everything about the right trail.
- A trail that does not exist is a single `0`.

Spots are numbered `1, 2, 3, ...` in the order in which their `1` is written.

**For every spot, give the spot from which its trail starts.** Spot `1` has no parent, so its answer is `0`.

Write the function `spotParents(notes)` (in Python and C: `spot_parents`) that returns the parents of spots `1, 2, ..., n`.
