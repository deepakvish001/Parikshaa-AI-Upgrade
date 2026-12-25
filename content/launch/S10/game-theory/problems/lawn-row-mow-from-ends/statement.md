A garden has a row of `n` lawn patches. Mowing patch `i` takes `a[i]` minutes.

Two gardeners take turns on a stretch of neighbouring patches. On a turn a gardener mows one or more patches from **one end** of the stretch (left or right). The total time of these patches must be at least `p` and at most `q` minutes. The mowed patches leave the stretch. A gardener who cannot make such a turn loses. Both play as well as possible.

The head gardener may give them any stretch `l..r`. **Count the stretches in which the gardener who starts loses.**

Write the function `lostStretches(a, p, q)` (in Python and C: `lost_stretches`).
