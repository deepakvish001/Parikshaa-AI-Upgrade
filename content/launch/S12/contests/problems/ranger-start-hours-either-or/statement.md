A safari park has `n` rangers. Each ranger picks a start hour, a whole number `0` or more. The head ranger has pinned `m` notes on the board. A note looks like this: "ranger `a` starts at hour `p` or later, **or** ranger `b` starts at hour `q` or earlier". Each of its two halves can be of either kind.

A note is obeyed when **at least one** of its two halves is true. Both halves may be about the same ranger.

**Choose all start hours so that every note is obeyed and the latest start hour is as small as possible. Print that latest hour**, or `-1` if no choice of hours obeys all notes.

Write the function `latestStart(n, notes)` (in Python and C: `latest_start`).
