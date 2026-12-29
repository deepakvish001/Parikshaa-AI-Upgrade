Count the stretches of lawn on which the starting player loses.

- A row has `n` patches. Mowing patch `i` takes `a[i]` minutes.
- Two players take turns on a stretch of neighbouring patches.
- A turn mows one or more patches from **one end** (left or right). Their total time must be at least `p` and at most `q` minutes. Mowed patches leave the stretch.
- A player who cannot make such a turn loses. Both play as well as possible.

Any stretch `l..r` may be given. **Count the stretches in which the player who starts loses.**

Write the function `lostStretches(a, p, q)` (in Python and C: `lost_stretches`).
