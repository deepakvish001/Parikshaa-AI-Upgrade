A patient at home sends `d` readings every morning: pulse, sleep, sugar and so on. A pulse of 95 may be normal after a short night and odd after a long one, so the readings must be judged **together**.

From old mornings the clinic knows the mean $\mu$ of the readings (`d` numbers) and their covariance matrix $\Sigma$ (`d` by `d`): $\Sigma_{ab}$ is the covariance of readings $a$ and $b$, and $\Sigma_{aa}$ is the variance of reading $a$. It uses the bell curve in `d` directions. The density at a morning $x$ is

$$p(x) = \frac{1}{\sqrt{(2\pi)^d \, |\Sigma|}} \exp\left(-\frac{1}{2} (x - \mu)^\top \Sigma^{-1} (x - \mu)\right)$$

Here $|\Sigma|$ is the determinant of $\Sigma$, $\Sigma^{-1}$ its inverse, and $\top$ turns the column $x - \mu$ into a row. The **score** of the morning is $\log p(x)$, with the natural log. The lower it is, the odder the morning.

**Write `log_scores(X, mean, cov)`.** `X` is a 2-D float array with `n` rows, one a morning, and `d` columns; `mean` has shape `(d,)` and `cov` has shape `(d, d)`. Return a 1-D array with the `n` scores. Do not change the inputs.

With many readings, $p(x)$ and $|\Sigma|$ can be far smaller or far larger than any number a float can hold. The score itself is always an ordinary number, and it must be correct.

The program around your function reads the cases and prints the results.
