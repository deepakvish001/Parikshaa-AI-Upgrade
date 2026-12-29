Keep a string of beads with save points to return to, and report how many colours it has.

A colour is a number from `1` to `100000`. There are `q` commands:

- `+ c`: thread a bead of colour `c` at the end.
- `S`: tie a save point at the string as it is now.
- `B`: go back to the **newest save point still there**. Beads threaded after it come off, and that save point is **used up**. With no save point, nothing happens.
- `?`: how many **different colours** are on the string now.

Save points can follow one another with no bead between.

**For every `?`, print the answer on its own line.** An empty string has `0` colours.

For example, `+ 3`, `S`, `+ 5`, `S`, `+ 3`, `+ 7`, `?` gives 3 (colours 3, 5 and 7). `B` leaves `3 5`, so `?` gives 2. Another `B` leaves `3`: 1.

Write `addBead(c)`, `savePoint()`, `goBack()` and `colourCount()` (in Python and C: `add_bead`, `save_point`, `go_back`, `colour_count`). With 80000 commands, all together must run in `O(q)` time, and `colourCount()` must not count from scratch.
