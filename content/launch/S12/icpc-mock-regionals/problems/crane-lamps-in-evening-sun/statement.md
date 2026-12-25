A shipyard has `n` cranes along a straight quay that runs from west to east. Crane `i` is a thin vertical mast that stands `x_i` metres from the west gate. It is `h_i` metres tall and has a lamp on its very top.

In the evening the sun is in the west. Its rays are parallel straight lines. While they travel east, they drop `p` metres for every `d` metres.

A lamp is **sunlit** if the ray that reaches it from the west touches no other crane on the way. A crane covers every height from `0` to its own `h`. So a ray that only grazes the top of another crane is **blocked** too.

The supervisor checks `q` moments of the evening, each with its own `p` and `d`. **For every moment, find how many lamps are sunlit.**

Write the function `sunlitLamps(x, h, p, d)` (in Python and C: `sunlit_lamps`) that returns the `q` counts in the order of the moments.
