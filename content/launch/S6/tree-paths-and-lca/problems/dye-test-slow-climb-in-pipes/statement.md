The water pipes of a colony form a binary tree of joints, with the pump at the top joint. Every joint has its own number. To test the pipes, a plumber drops dye into joint `s` at minute `0`.

The dye spreads into every pipe at once, but not at one speed:

- going **down**, from a joint to its child, it takes `1` minute;
- going **up**, from a joint to its parent, it takes `u` minutes.

**Find the minute at which the last joint gets the dye.**

Write the function `lastDye(root, s, u)` (in Python and C: `last_dye`) that returns this minute.
