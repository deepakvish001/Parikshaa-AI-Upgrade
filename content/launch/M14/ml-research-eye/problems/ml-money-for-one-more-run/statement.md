With money for one more run among `n` related model variants, find which run is worth the most per rupee.

**Write two functions:**

- `gain(i, m, A, u, t)` returns $G_i$. `A` `(n, d)`; `m`, `u`, `t` `(n,)`; `i` from 0.
- `next_run(m, A, u, t, price)` uses `gain`: returns all `n` gains, the variant with the largest gain **per rupee** (counted from 1, not 0), and its gain per 1000 rupees.

The belief about variant $i$'s true score:

$$\theta_i = m_i + \sum_{f=1}^{d} A_{if} \cdot g_f + u_i \cdot h_i$$

All $g_f$, $h_i$ are independent standard normals. $g_f$ is shared luck of part $f$; $h_i$ is variant $i$'s own. So $m_i$ is today's expected true score.

Running variant $i$ costs $c_i$ rupees and shows $\theta_i$ plus normal error (mean 0, standard deviation $t_i$, independent). The belief about **all** variants updates by probability rules, and the one with the largest expected true score ships (any variant, run or not).

$$G_i = \mathbb{E}[\text{largest expected true score after the run}] - \max_j m_j$$

averaged over what the run may show under today's belief. The answer must be exact up to rounding, not a random-sampling average.
