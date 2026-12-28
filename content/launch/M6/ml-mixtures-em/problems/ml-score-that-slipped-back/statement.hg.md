Ek chai company map par `n` stalls ko `k` Gaussian groups mein fit karti hai. Tareeka wahi aam hai: har stall ko groups mein baanto, shares se groups dobara fit karo, dohrao. Har round ke baad wo saare stalls ki log-likelihood likhti hai.

**Ye score ek round se agle round mein kabhi girna nahi chahiye.** Diye hue program mein kabhi kabhi girta hai. Beech ke size ke gol groups par kisi ko pata nahi chala; lambe, tedhe ya phaile hue groups par score chadhta hai, peeche khisakta hai, aur aakhri groups bhi galat aate hain. Galti ek se zyada ho sakti hai.

Program ko ye karna chahiye:

1. Weights $1/k$, diye hue means, aur har group ke liye covariance $\text{spread} \cdot I$ se shuru karo.
2. Abhi ki values se har stall $x_i$ aur group $j$ ki weighted density $w_j \, N(x_i; \mu_j, C_j)$ nikalo, jahan do dimensions mein

$$N(x; \mu, C) = \frac{1}{2 \pi \sqrt{\det C}} \exp\left(-\frac{1}{2} (x - \mu)^\top C^{-1} (x - \mu)\right)$$

3. $\sum_i \log \sum_j w_j N(x_i; \mu_j, C_j)$, natural log ke saath, `history` mein jodo.
4. `rounds` refits ho gaye hon to yahin ruko. Warna shares ek stall ki densities hain, unke sum se divide ki hui. Refit: weight shares ka mean hai, mean share se weighted mean hai, aur covariance **naye** mean ke around $(x_i - \mu_j)(x_i - \mu_j)^\top$ ka share se weighted mean hai. Step 2 par wapas jao.

**`fit_clouds(x, means, spread, rounds)` ko theek karo.** `x` ki shape `(n, 2)` hai aur `means` ki `(k, 2)`. `history` return karo jismein `rounds + 1` values hon, aur aakhri weights `(k,)`, means `(k, 2)` aur covariances `(k, 2, 2)`. Tum ise naye sire se bhi likh sakte ho.
