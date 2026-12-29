Return the natural log of the multivariate normal density at every row of `X`.

A patient sends `d` readings each morning; a pulse of 95 may be normal or odd depending on the others, so they are judged **together**. The clinic knows the mean $\mu$ and covariance $\Sigma$ (`d` × `d`):

$$p(x) = \frac{1}{\sqrt{(2\pi)^d \, |\Sigma|}} \exp\left(-\frac{1}{2} (x - \mu)^\top \Sigma^{-1} (x - \mu)\right)$$

$|\Sigma|$ is the determinant and $\Sigma^{-1}$ the inverse. The **score** is $\log p(x)$; lower means odder.

**Write `log_scores(X, mean, cov)`.** `X` is a 2-D float array, `n` mornings by `d` columns; `mean` `(d,)`, `cov` `(d, d)`.

**Return a 1-D array of the `n` scores.** Do not change the inputs.

With many readings $p(x)$ and $|\Sigma|$ can be far outside float range, but the score is an ordinary number and must be correct. The surrounding program reads the cases and prints the results.
