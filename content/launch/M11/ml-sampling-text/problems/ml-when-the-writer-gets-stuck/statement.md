A story program writes one word at each step. Its log holds, for every step, the chances it gave to the `n` words of its list. When the program is stuck in a loop, it is almost sure of the next word for many steps in a row. You read the log and look for that place.

The **entropy** of a step, in bits, is

$$H = -\sum_{i} p_i \log_2 p_i$$

where $p_i$ is the chance of word $i$. A word with chance 0 adds nothing. The **effective number of choices** of the step is $2^{H}$: a fair choice between 4 words gives exactly 4.

**Write `read_run(P, line, r)`.** `P` is a float array of shape `(m, n)`, one row a step. Return three things:

1. the array of the `m` entropies,
2. the array of the `m` effective numbers of choices,
3. the first step of the **first** stretch of `r` steps in a row whose entropies are all **strictly under** `line`, or `-1` if there is none. Steps are numbered from 0.
