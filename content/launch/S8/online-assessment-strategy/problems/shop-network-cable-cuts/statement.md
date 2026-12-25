A shop chain has `n` billing machines. Machine `1` sits at the head office. `m` cables join pairs of machines, and data can pass through any number of cables.

Then `q` cables are cut, one after another. A cut cable never comes back.

**After each cut, find how many machines cannot reach machine `1`.** A machine that could not reach it even before the first cut is also counted.

Write the function `cutOff(n, u, v, cut)` (in Python and C: `cut_off`) that returns one number for each cut.
