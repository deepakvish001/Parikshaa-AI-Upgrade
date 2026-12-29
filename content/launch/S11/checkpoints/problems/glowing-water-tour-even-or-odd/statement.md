For each tour, print the largest glow a diver can have at the end.

- `n` pools are joined by `m` two-way pipes. Pipe `i` joins pools `u` and `v` and has a dye code `w`.
- The glow starts at `0`. Each swim through a pipe makes it `glow XOR w`. Any pipe and pool may be used any number of times, and every pass changes the glow again.
- Each of `q` tours is `a b p`: start in pool `a`, end in pool `b`, and the number of pipe passes must be **even** if `p = 0` and **odd** if `p = 1`.
- A tour with no pass is allowed, and `0` is even.

Write the function `bestGlows(n, pipes, tours)` (in Python and C: `best_glows`). **Return the `q` largest glows, with `-1` for a tour that does not exist.**
