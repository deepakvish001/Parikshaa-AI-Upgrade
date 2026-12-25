An escaped prisoner hides in a straight tunnel with `w` cells, numbered `1` to `w`. At minute `0` he may be in any cell. Each minute he either stays or moves to a neighbouring cell. He cannot leave the tunnel.

The police make `q` raids. Raid `i` happens at minute `t[i]` and searches all cells from `l[i]` to `r[i]` at that instant. He was **not** found by any raid, so at minute `t[i]` he was outside that raid's cells. The raids are listed in the order of time.

**After each raid, how many cells can he be in at that minute?** A cell counts if some way of moving from minute `0` puts him there now and has avoided every raid so far. If the count becomes `0`, the story cannot be true, and it stays `0`.

Write the function `hidingPlaces(w, t, l, r)` (in Python and C: `hiding_places`) that returns the `q` counts.
