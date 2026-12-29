Missing gauge values ko Gaussian conditional mean se bharo, aur conditional variance batao.

`d` gauges ka mean $\mu$ aur covariance $\Sigma$ hai; ek din ki baarish Gaussian hai:

$$p(x) = \frac{1}{\sqrt{(2\pi)^d \, |\Sigma|}} \exp\left(-\frac{1}{2} (x - \mu)^\top \Sigma^{-1} (x - \mu)\right)$$

Har din kuch gauges chup rehte hain; baaki **known**. Har chup gauge $j$ ke liye, us din ke **saare** known gauges diye hon to:

- $x_j$ ka mean (khaali jagah bharta hai);
- $x_j$ ka variance. Baaki chup gauges anjaan hi rehte hain, kisi value par fix nahi.

**`fill_silent(X, mean, cov)` likho.** `X` 2-D float array, din by gauges, chup ke liye `nan`.

**`X` ki shape ke do arrays return karo:**

- `filled`: known values waisi hi, har `nan` ki jagah mean;
- `unsure`: har chup gauge ka variance, har known ka `0`.

Koi gauge report na kare to mean $\mu_j$ aur variance $\Sigma_{jj}$. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
