Dye is dropped into joint `s` of a binary tree at minute `0`. Find the minute at which the last joint gets it.

- Every joint has its own number. The pump is at the top joint.
- The dye spreads into every pipe at once, but not at one speed.
- Going **down**, from a joint to its child, takes `1` minute.
- Going **up**, from a joint to its parent, takes `u` minutes.

**Return the minute when the last joint gets the dye.**

Write the function `lastDye(root, s, u)` (in Python and C: `last_dye`) that returns this minute.
