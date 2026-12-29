A ring conveyor has `m` bays, numbered `1` to `m` clockwise, so bay `1` comes after bay `m`. There are `n ≤ m` nozzles. Nozzle `i` is put on at bay `p_i`, rides clockwise through `0` or more bays, and is lifted off at some bay. **No two nozzles may be lifted off at the same bay.** Nozzles may be put on at the same bay, and never block each other.

`K` is enough if every nozzle can ride at most `K` bays. The plan then changes `q` times: each change moves the starting bay of one nozzle, and stays for all later ones.

**After each change, find the smallest `K` that is enough.**

Write the function `longestRides(m, p, changes)` (in Python and C: `longest_rides`). `changes` lists pairs `(i, y)`: nozzle `i` now starts at bay `y`. Return one number per change.
