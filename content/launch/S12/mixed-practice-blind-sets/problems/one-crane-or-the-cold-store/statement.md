**Find the smallest total number of rupees lost or paid.**

- `n` boats arrive at time `0`. There is **one crane**, which unloads one boat at a time, without stopping in the middle.

For boat `i` you choose one of two things:

- **Unload it here.** This takes `t_i` hours of the crane. Its fish lose `d_i` rupees for every hour from time `0` until this boat is fully unloaded.
- **Send it away.** This costs a fixed `p_i` rupees, takes no crane time, and nothing else is lost.

You also choose the order in which the crane serves the boats.

Write the function `leastLoss(boats)` (in Python and C: `least_loss`) that returns it. Each boat is `t, d, p`.
