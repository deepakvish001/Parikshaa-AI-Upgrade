`n` fishing boats reach a harbour at time `0`. The harbour has **one crane**, which unloads one boat at a time, without stopping in the middle.

For boat `i` the harbour master chooses one of two things:
- **Unload it here.** This takes `t_i` hours of the crane. Its fish lose `d_i` rupees for every hour from time `0` until this boat is fully unloaded.
- **Send it away** to the cold store of another port. This costs a fixed `p_i` rupees, takes no crane time, and nothing else is lost.

He also chooses the order in which the crane serves the boats.

**Find the smallest total number of rupees lost or paid.**

Write the function `leastLoss(boats)` (in Python and C: `least_loss`) that returns it. Each boat is `t, d, p`.
