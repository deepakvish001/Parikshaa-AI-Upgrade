Aisa Gaussian mixture EM theek karo jiska log-likelihood kabhi girta hai, jo **kabhi nahi hona chahiye**. Lambe, tirche ya chaude groups par aakhri groups bhi galat hain. Ek se zyada galti ho sakti hai.

Program ko ye karna chahiye:

1. Weights $1/k$, diye means, aur har group ke covariance $\text{spread} \cdot I$ se shuru.
2. Har point $x_i$ aur group $j$ ke liye weighted density $w_j \, N(x_i; \mu_j, C_j)$ nikaalo, jahan do dimensions mein

$$N(x; \mu, C) = \frac{1}{2 \pi \sqrt{\det C}} \exp\left(-\frac{1}{2} (x - \mu)^\top C^{-1} (x - \mu)\right)$$

3. $\sum_i \log \sum_j w_j N(x_i; \mu_j, C_j)$ (natural log) `history` mein jodo.
4. `rounds` refits ke baad yahin ruko. Warna shares point ki densities bhaag unka jod hain. Refit: weight mean share, mean share-weighted mean, covariance **naye** mean ke aas-paas $(x_i - \mu_j)(x_i - \mu_j)^\top$ ka share-weighted mean. Step 2 par wapas.

**`fit_clouds(x, means, spread, rounds)` theek karo.** `x` ka shape `(n, 2)`, `means` ka `(k, 2)`. `rounds + 1` values wala **`history`, aur aakhri weights `(k,)`, means `(k, 2)` aur covariances `(k, 2, 2)` return karo**. Naya bhi likh sakte ho.
