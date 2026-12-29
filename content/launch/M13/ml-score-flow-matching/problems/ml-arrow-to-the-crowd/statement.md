Compute the log density of a Gaussian at many points, and its gradient by the point (the **score**).

**Write `crowd_arrows(X, mu, cov)`.** `X` `(n, d)`, one point per row; `mu` `(d,)` is the centre $\mu$; `cov` `(d, d)` is $\Sigma$, symmetric with positive spread in every direction.

$$p(x) = \frac{1}{\sqrt{(2\pi)^d \det \Sigma}} \exp\left(-\frac{1}{2}(x - \mu)^\top \Sigma^{-1} (x - \mu)\right)$$

The arrow is $s(x) = \nabla_x \log p(x)$, with natural log.

**Return two arrays:** the log densities `(n,)` and the arrows `(n, d)`.

The determinant can be smaller or larger than any float can hold; the log density must still be right. Do not change the inputs.
