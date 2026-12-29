**For each of `q` moments, find how many lamps are sunlit.**

- There are `n` cranes on a straight line from west to east. Crane `i` is a thin vertical mast `x_i` metres from the west gate, `h_i` metres tall, with a lamp on its very top.
- The sun is in the west. Its rays are parallel straight lines. While they travel east, they drop `p` metres for every `d` metres. Each moment has its own `p` and `d`.
- A lamp is **sunlit** if the ray that reaches it from the west touches no other crane on the way.
- A crane covers every height from `0` to its own `h`. So a ray that only grazes the top of another crane is **blocked** too.

Write the function `sunlitLamps(x, h, p, d)` (in Python and C: `sunlit_lamps`) that returns the `q` counts in the order of the moments.
