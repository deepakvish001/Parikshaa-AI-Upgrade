**After each cable cut, find how many machines cannot reach machine `1`.** A machine that could not reach it even before the first cut is also counted.

- There are `n` billing machines and `m` cables. Each cable joins two machines, and data can pass through any number of cables.
- Then `q` cables are cut, one after another. A cut cable never comes back.

Write the function `cutOff(n, u, v, cut)` (in Python and C: `cut_off`) that returns one number for each cut.
