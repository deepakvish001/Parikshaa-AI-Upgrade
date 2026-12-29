Fit a normal curve to times where some are only known to be **more than** a cut `c`, with `rounds` EM rounds from a guess.

One round, from $\mu, \sigma$ to the next:

1. For a time known only as more than $c$, the hidden $x$ follows the present normal curve **restricted to** $x > c$; expected values $\mathbb{E}$ use this curve. For a known time the expected value is the value itself.
2. The new mean over all $n$ shoppers:
$$\mu' = \frac{1}{n} \sum_i \mathbb{E}[x_i]$$
3. The new variance around the **new** mean, still with the present curve in the expected value:
$$v' = \frac{1}{n} \sum_i \mathbb{E}\left[(x_i - \mu')^2\right]$$
4. If $v'$ is below $10^{-6}$, use $10^{-6}$. Then $\sigma' = \sqrt{v'}$.

After the last round, the **score** is the sum of $\log f(x)$ over known times plus the sum of $\log P(X > c)$ over the others (natural log), $f$ the normal density.

**Write `fit_cut_times(known, cuts, mu, sigma, rounds)`.** `known` holds full times and `cuts` the values `c`; 1-D float arrays, one may be empty. **Return the final `mu`, the final `sigma` and the score.** Do not change the inputs.

You have NumPy and `math`, which has `math.erfc`. A cut may lie 100,000 standard deviations above the present mean, where $P(X > c)$ is far below anything a float can hold, and the answer must still be exact.
