An aquarium has `n` pools and `m` two-way pipes. Pipe `i` joins pools `u` and `v` and carries a dye with code `w`.

A diver's suit starts with glow `0`. Each time he swims through a pipe, the glow becomes `glow XOR w`. He may use the same pipe and the same pool any number of times, and every pass changes the glow again.

Each of `q` tours is given as `a b p`. The diver starts in pool `a`, ends in pool `b`, and the number of pipe passes must be **even** if `p = 0` and **odd** if `p = 1`. A tour with no pass at all is allowed, and `0` is even.

**For each tour print the largest glow he can have at the end, or `-1` if no such tour exists.**

Write the function `bestGlows(n, pipes, tours)` (in Python and C: `best_glows`) that returns the `q` answers.
