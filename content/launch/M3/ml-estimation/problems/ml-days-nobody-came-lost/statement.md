A village clinic writes one line in its register for each day on which at least one patient came: the number of patients that day. When nobody came, nobody wrote anything, and it is not known how many such days there were.

Over all days, written or not, the number of patients $K$ follows a Poisson model with some rate $\lambda > 0$:

$$P(K = k) = \frac{\lambda^k e^{-\lambda}}{k!}, \qquad k = 0, 1, 2, \dots$$

Days are independent. A written line is therefore a draw of $K$ from the days that had at least one patient. Let $L(\lambda)$ be the natural log of the probability of the whole register, given that each of its days had at least one patient.

**Write `rate_from_open_days(counts)`.** `counts` is a 1-D integer array with the `n` written numbers, all at least 1. Return three numbers:

1. $\hat{\lambda}$, the rate for which $L$ is largest;
2. its standard error, read from how sharply $L$ bends there: $1 / \sqrt{-L''(\hat{\lambda})}$;
3. the probability, at that rate, that a day is empty.

If every count is 1, no positive rate is best: $L$ keeps growing as $\lambda$ goes to 0. Then return 0, 0 and 1. Do not change the inputs.
