Shaant paani mein syaahi ki ek boond phailti hai. Uske kan ek baadal bana lete hain: beech ke paas bahut, door kam, aur ye baadal lamba aur tedha ho sakta hai. Har kan ke liye humein ek teer chahiye jo bataye ki **baadal kis disha mein sabse tezi se ghana hota hai**, aur kitne zor se.

Ye baadal $d$ dimensions ka Gaussian hai, jiska centre $\mu$ aur covariance matrix $\Sigma$ hai (symmetric, aur har disha mein phailaav positive hai). Point $x$ par iski density hai

$$p(x) = \frac{1}{\sqrt{(2\pi)^d \det \Sigma}} \exp\left(-\frac{1}{2}(x - \mu)^\top \Sigma^{-1} (x - \mu)\right)$$

$x$ par teer log density ka point ke hisaab se gradient hai: $s(x) = \nabla_x \log p(x)$, jahan $\log$ natural logarithm hai.

**`crowd_arrows(X, mu, cov)` likho.** `X` ka shape `(n, d)` hai, har row ek point; `mu` ka shape `(d,)` hai; `cov` hi $\Sigma$ hai, shape `(d, d)`. Do arrays return karo: log densities, shape `(n,)`, aur teer, shape `(n, d)`.

Determinant itna chhota ya bada ho sakta hai ki kisi float mein na aaye; log density tab bhi sahi honi chahiye. Inputs ko mat badalna.
