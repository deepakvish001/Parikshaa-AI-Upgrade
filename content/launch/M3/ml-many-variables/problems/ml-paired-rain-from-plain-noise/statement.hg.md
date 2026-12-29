`paired_rain(Z, mean, cov)` theek karo, jo independent noise (mean 0, variance 1) ko correlated baarish banata hai.

`d` me se town $i$ ka mean $\mu_i$ hai aur towns ki covariance $\Sigma$. Noise $z_1, \dots, z_d$ wale ek din ke liye:

$$x_i = \mu_i + w_{i1} z_1 + w_{i2} z_2 + \dots + w_{ii} z_i$$

Yaani town 1 sirf $z_1$ use karta hai, town 2 sirf $z_1$ aur $z_2$. Weights saare dino me same hain, theek covariance $\Sigma$ dete hain, aur $w_{ii} \ge 0$.

**Copy wala gauge:** pehle towns ke baad kisi town ke liye bacha variance `0.000001` se kam ho to $w_{ii} = 0$ aur baad ka koi town $z_i$ use nahi karta. Variance 0 wala town bhi aisa hi hai.

`Z` 2-D float array hai (din by noise numbers), `mean` `(d,)`, `cov` `(d, d)`. Result ki shape `Z` jaisi: din by towns.

Starter galat hai:

- jude na hue towns theek hain;
- 2 jude towns me town 1 zyada aur town 2 kam badla;
- ek chhat par do gauges hon to poore columns `nan` aaye.

**`paired_rain(Z, mean, cov)` theek karo.** Ek se zyada galti ho sakti hai. Inputs ko mat badalna. Aas paas ka program sahi hai.
