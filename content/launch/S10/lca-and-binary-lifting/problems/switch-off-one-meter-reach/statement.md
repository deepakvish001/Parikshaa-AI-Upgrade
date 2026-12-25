An electricity board has `n` poles joined by lines into a tree. Pole `1` is at the substation, and every other pole `i` has one line to pole `parent[i]`. Every pole carries a smart meter.

The **distance** between two poles is the number of lines on the route between them. The **spread** of a group of meters is the largest distance between two poles of the group. A group of one meter has spread `0`.

For a test, the board takes the meters on poles `l, l+1, ..., r` (at least two of them). It must switch off **exactly one** meter of this group. The lines stay as they are, so signals still travel through that pole.

**For each test, find the smallest spread the remaining meters can have.**

Write the function `reachAfterOneOff(n, parent, tests)` (in Python and C: `reach_after_one_off`) that returns one number for every test.
