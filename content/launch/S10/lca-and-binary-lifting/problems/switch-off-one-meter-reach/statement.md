For each test, switch off one meter from a range so that the remaining meters are as close together as possible.

`n` poles are joined into a tree. Pole `1` is at the substation, and every other pole `i` has one line to pole `parent[i]`. Every pole carries a meter.

The **distance** between two poles is the number of lines on the route between them. The **spread** of a group of meters is the largest distance between two poles of the group. A group of one meter has spread `0`.

A test takes the meters on poles `l, l+1, ..., r` (at least two). **Exactly one** meter of the group must be switched off. The lines stay, so signals still travel through that pole.

**Return the smallest spread the remaining meters can have.**

Write the function `reachAfterOneOff(n, parent, tests)` (in Python and C: `reach_after_one_off`) that returns one number for every test.
