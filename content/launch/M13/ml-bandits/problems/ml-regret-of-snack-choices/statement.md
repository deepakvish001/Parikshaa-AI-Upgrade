A school fair sells `k` snacks. Snack `a` gives `means[a]` joy points **on average**. One plate can taste better or worse than that average: that part is luck. A plate can even give negative joy.

Meenu ate `n` plates, one after another, and kept a log: which snack she picked, and how many points that plate gave. The school now knows the true averages and wants to grade her **choices**, not her luck.

The **regret** of one pick is the average of the best snack on sale minus the average of the snack she picked. The best snack is the one with the largest true average, even if she never tried it. With $\mu_a$ for the average of snack $a$ and $a_i$ for pick number $i$:

$$R_t = \sum_{i=1}^{t} \left( \max_a \mu_a - \mu_{a_i} \right)$$

**Write `regret_log(means, picks, rewards)`.** All three are 1-D arrays; `picks` counts snacks from 0. Return two arrays of length `n`: the total regret $R_t$ after each plate, and the regret per plate so far, $R_t / t$. Do not change the inputs.

The program around your function reads the cases and prints the results.
