After each raid, count the cells where a prisoner can be at that minute.

- A straight tunnel has `w` cells, numbered `1` to `w`. At minute `0` he may be in any cell.
- Each minute he stays or moves to a neighbouring cell. He cannot leave the tunnel.
- There are `q` raids in order of time. Raid `i` happens at minute `t[i]` and searches all cells from `l[i]` to `r[i]` at that instant. He was **not** found, so then he was outside those cells.
- A cell counts if some way of moving from minute `0` puts him there now and has avoided every raid so far.

If the count becomes `0`, it stays `0`.

Write the function `hidingPlaces(w, t, l, r)` (in Python and C: `hiding_places`). **Return the `q` counts.**
