Estimate the Poisson rate when days with zero patients were never recorded.

The register has one line for each day with at least one patient. Over all days, $K$ is Poisson with rate $\lambda > 0$:

$$P(K = k) = \frac{\lambda^k e^{-\lambda}}{k!}, \qquad k = 0, 1, 2, \dots$$

Days are independent, so a line is a draw of $K$ given $K \ge 1$. $L(\lambda)$ is the natural log of the probability of the whole register under that condition.

**Write `rate_from_open_days(counts)`.** `counts` is a 1-D integer array of `n` numbers, all at least 1.

**Return three numbers:**

1. $\hat{\lambda}$, the rate with largest $L$;
2. its standard error $1 / \sqrt{-L''(\hat{\lambda})}$;
3. the probability at that rate that a day is empty.

If every count is 1, $L$ keeps growing as $\lambda \to 0$: return 0, 0 and 1. Do not change the inputs.
