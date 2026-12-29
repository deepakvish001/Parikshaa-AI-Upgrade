Har clinic ke theek hone wale share ke liye plain aur Wilson confidence interval lautao.

`n` me se `k` patients theek hue, $\hat{p} = k / n$. `z` width number hai (95 percent ke liye 1.96).

**Plain range**, 0 se 1 tak kaat kar:

$$\hat{p} \pm z \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}$$

(3 me se 3 par ye "1 se 1 tak" kehta hai.)

**Honest range:** 0 se 1 tak har wo $p$ jiske liye

$$|\hat{p} - p| \le z \sqrt{\frac{p(1 - p)}{n}}$$

Ye ek hi lagaatar range banti hai.

**`two_ranges(k, n, z)` likho.** `k`, `n` same lambai ke 1-D integer arrays, har clinic ka ek; `z` ek number.

**Chaar float arrays return karo:** plain low aur high, phir honest low aur high. `n` 0 ho to dono ranges 0 se 1. Inputs ko mat badalna.
