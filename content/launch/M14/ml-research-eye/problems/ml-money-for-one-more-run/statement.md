A team has `n` variants of a model that forecasts the water level of a dam. The variants share parts, so if one turns out better than thought, its relatives probably are too. There is money for **one more run** of one variant. After it, the team ships the variant that then looks best. Which run is worth its price?

### What the team believes

The true score of variant $i$ is not known. The belief about it, with everything learned so far already counted, is

$$\theta_i = m_i + \sum_{f=1}^{d} A_{if} \cdot g_f + u_i \cdot h_i$$

All the $g_f$ and $h_i$ are independent standard normal numbers. $g_f$ is the unknown luck of shared part $f$, the same number for every variant; $h_i$ belongs to variant $i$ alone. So $m_i$ is the expected true score today.

### One more run

Running variant $i$ costs $c_i$ rupees and shows one number: $\theta_i$ plus a normal error with mean 0 and standard deviation $t_i$, independent of everything else. The team then updates its belief about **all** variants by the rules of probability, and ships the one whose expected true score is now the largest. It may ship any variant, run or not.

The **gain** of running $i$ is

$$G_i = \mathbb{E}[\text{largest expected true score after the run}] - \max_j m_j$$

where the average is over what the run may show, according to today's belief.

**Write two functions:**

- `gain(i, m, A, u, t)` returns $G_i$. `A` has shape `(n, d)`; `m`, `u` and `t` have shape `(n,)`; `i` counts from 0.
- `next_run(m, A, u, t, price)` uses `gain`. It returns the array of all `n` gains, the number of the variant with the largest gain **per rupee**, counted from 1, and that variant's gain per 1000 rupees.

The answer must be exact up to rounding, not an average over random draws. The program around your functions reads the cases and prints the results.
