Kai points par Gaussian ki log density, aur point ke hisaab se uska gradient (**score**) nikaalo.

**`crowd_arrows(X, mu, cov)` likho.** `X` `(n, d)`, har row ek point; `mu` `(d,)` centre $\mu$ hai; `cov` `(d, d)` $\Sigma$ hai, symmetric aur har disha mein positive spread wala.

$$p(x) = \frac{1}{\sqrt{(2\pi)^d \det \Sigma}} \exp\left(-\frac{1}{2}(x - \mu)^\top \Sigma^{-1} (x - \mu)\right)$$

Arrow $s(x) = \nabla_x \log p(x)$ hai, natural log ke saath.

**Do arrays return karo:** log densities `(n,)` aur arrows `(n, d)`.

Determinant float ki pahunch se chhota ya bada ho sakta hai; log density tab bhi sahi honi chahiye. Inputs ko mat badalna.
