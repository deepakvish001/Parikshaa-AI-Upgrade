A stand has a period `p`, and shows **gold** at minute `t` when `t mod p` is at least `s` and less than `s + d`. There are no stands at the start, and `e` events happen:

- `1 p s d`: a new stand is placed. Stands get the numbers 1, 2, 3, ... in the order they are placed.
- `2 j`: stand number `j` is removed.
- `3 t`: asks about minute `t`.

**For every event of type 3, find how many stands that are there right now show gold at minute `t`.** The minutes `t` of the questions can come in any order.

Write the function `goldCounts(events)` (in Python and C: `gold_counts`) that returns the answers in order.
