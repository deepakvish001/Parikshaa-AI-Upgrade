A coin museum uses turning display stands. A stand has a period `p`. It shows its **gold** face at minute `t` when the remainder `t mod p` is at least `s` and less than `s + d`. At all other minutes it shows the silver face.

The museum starts with no stands. `e` events happen one after another:

- `1 p s d`: a new stand is placed. Stands get the numbers 1, 2, 3, ... in the order they are placed.
- `2 j`: stand number `j` is removed.
- `3 t`: a visitor asks about minute `t`.

**For every event of type 3, find how many stands that are in the museum right now show gold at minute `t`.** The minutes `t` of the questions can come in any order.

Write the function `goldCounts(events)` (in Python and C: `gold_counts`) that returns the answers in order.
