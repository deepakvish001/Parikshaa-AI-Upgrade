From a log of snack picks and the true average of each snack, compute the regret after every pick.

**Write `regret_log(means, picks, rewards)`.** All three are 1-D arrays. `means[a]` is the true average joy of snack `a`, `picks` are the snacks chosen (from 0), and `rewards` the points each plate gave (they can be negative).

The regret of one pick is the best true average minus the true average of the picked snack. It judges the choice, not the luck of one plate. The best snack counts even if it was never picked. With $\mu_a$ the average of snack $a$ and $a_i$ pick number $i$:

$$R_t = \sum_{i=1}^{t} \left( \max_a \mu_a - \mu_{a_i} \right)$$

**Return two arrays of length `n`**: the total regret $R_t$ after each plate, and the regret per plate so far, $R_t / t$. Do not change the inputs.
