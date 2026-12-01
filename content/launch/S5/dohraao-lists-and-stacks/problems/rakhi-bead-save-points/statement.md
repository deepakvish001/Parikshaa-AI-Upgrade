Before Raksha Bandhan, Meena didi sells rakhis at a small stall in Jaipur. For each customer she threads beads on a silk string, one at the end at a time. Customers keep changing their minds, so she uses a trick: at any moment she can tie a small **knot** in her mind, a save point, and later go **back** to it.

Every bead has a colour, a number from `1` to `100000`. You get `q` commands, one per line:

- `+ c`: thread a bead of colour `c` at the end of the string.
- `S`: tie a save point at the string as it is now.
- `B`: go back to the **newest save point that is still there**. Every bead threaded after that save point comes off, and the save point itself is **used up**. If there is no save point, nothing happens.
- `?`: the customer asks how many **different colours** are on the string now.

Save points can be tied one after another, even with no bead in between. Each `B` uses up exactly one save point, the newest one.

**For every `?`, print the answer on its own line.** An empty string has `0` colours.

For example: `+ 3`, `S`, `+ 5`, `S`, `+ 3`, `+ 7`, `?` gives 3 (colours 3, 5 and 7). Then `B` goes back to the second save point: the string is `3 5` again, so `?` gives 2. Another `B` goes back to the first save point: only `3` is left, and `?` gives 1.

Write four functions: `addBead(c)`, `savePoint()`, `goBack()` and `colourCount()` (in Python and C: `add_bead`, `save_point`, `go_back`, `colour_count`). There can be 80000 commands. One `B` may take off many beads, but all the commands together must run in `O(q)` time, and `colourCount()` must not count the colours from scratch.
