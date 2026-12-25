A rocket factory has a ring conveyor with `m` bays, numbered `1` to `m` clockwise, so bay `1` comes after bay `m`. There are `n ≤ m` nozzles. Nozzle `i` is put on the ring at bay `p_i`. It may ride clockwise through `0` or more bays and is then lifted off at some bay. **No two nozzles may be lifted off at the same bay.** Nozzles may be put on at the same bay, and riding nozzles never block each other.

If every nozzle rides at most `K` bays, we call `K` enough. The plan then changes `q` times: each change moves the starting bay of one nozzle, and the change stays for all later ones.

**After each change, find the smallest `K` that is enough.**

Write the function `longestRides(m, p, changes)` (in Python and C: `longest_rides`). `changes` lists pairs `(i, y)`: nozzle `i` now starts at bay `y`. Return one number per change.
