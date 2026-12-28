A drop of ink spreads in still water. The grains end up as a cloud: many near the middle, few far out, and the cloud may be long and tilted. For every grain we want an arrow that says **in which direction the cloud gets denser fastest**, and how strongly.

The cloud is a Gaussian in $d$ dimensions with centre $\mu$ and covariance matrix $\Sigma$ (symmetric, and every direction has a positive spread). Its density at a point $x$ is

$$p(x) = \frac{1}{\sqrt{(2\pi)^d \det \Sigma}} \exp\left(-\frac{1}{2}(x - \mu)^\top \Sigma^{-1} (x - \mu)\right)$$

The arrow at $x$ is the gradient of the log density by the point: $s(x) = \nabla_x \log p(x)$, where $\log$ is the natural logarithm.

**Write `crowd_arrows(X, mu, cov)`.** `X` has shape `(n, d)`, one point a row; `mu` has shape `(d,)`; `cov` is $\Sigma$ with shape `(d, d)`. Return two arrays: the log densities, shape `(n,)`, and the arrows, shape `(n, d)`.

The determinant can be smaller or larger than any float can hold; the log density must still be right. Do not change the inputs.
