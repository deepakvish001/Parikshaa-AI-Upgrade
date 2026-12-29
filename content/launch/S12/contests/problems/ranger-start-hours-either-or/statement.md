**Choose a start hour for each of `n` rangers so that every note is obeyed and the latest start hour is as small as possible. Print that latest hour**, or `-1` if no choice obeys all notes.

- A start hour is a whole number `0` or more.
- There are `m` notes. A note says: ranger `a` starts at hour `p` or later (or earlier), **or** ranger `b` starts at hour `q` or earlier (or later). Each half can be of either kind.
- A note is obeyed when **at least one** of its two halves is true.
- Both halves may be about the same ranger.

Write the function `latestStart(n, notes)` (in Python and C: `latest_start`).
