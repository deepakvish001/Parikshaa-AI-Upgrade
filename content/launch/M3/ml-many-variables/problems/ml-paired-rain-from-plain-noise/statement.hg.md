Ek flood office ko `d` towns ke liye bahut se banaawati monsoon ke din chahiye. Paas ke towns ki baarish judi hoti hai, isliye ek din ke numbers bhi jude hone chahiye. Office ke paas sirf saada noise hai: mean 0 aur variance 1 wali bell curve ke numbers, jo aapas mein jude nahi. Use aise towns chahiye jinke means $\mu_1, \dots, \mu_d$ hon aur covariance matrix $\Sigma$ di hui ho, jahan $\Sigma_{ij}$ towns $i$ aur $j$ ka covariance hai. Noise $z_1, \dots, z_d$ wale ek din ke liye uska plan:

$$x_i = \mu_i + w_{i1} z_1 + w_{i2} z_2 + \dots + w_{ii} z_i$$

Yaani town 1 sirf $z_1$ use karta hai, town 2 sirf $z_1$ aur $z_2$, aur aage aise hi. Weights $w$ saare dino ke liye same hain, wo towns ko theek covariance $\Sigma$ dete hain, aur town ka aakhri weight $w_{ii}$ kabhi 0 se neeche nahi hota.

**Nakal wala gauge.** Kabhi kabhi pehle ke towns ka noise hi kisi town ko poora tay kar deta hai. Hum aisa tab kehte hain jab uske liye bacha hua variance `0.000001` se kam ho. Tab $w_{ii} = 0$ hai, aur baad ka koi town bhi $z_i$ use nahi karta. Variance 0 wala town bhi aisa hi town hai.

**Starter ka function `paired_rain(Z, mean, cov)` yahi karne ke liye hai, par uske din galat hain. Use theek karo.** `Z` 2-D float array hai, ek row ek din aur ek column ek noise number; `mean` ka shape `(d,)` hai aur `cov` ka shape `(d, d)`. `Z` ke shape ka array return karo: ek row ek din, ek column ek town.

Office ne ye dekha:

- towns jude na hon to sab theek hai;
- do jude hue towns mein pehla town zaroorat se zyada badla aur doosra kam;
- ek hi chhat par do gauges hon to poore columns `nan` aaye.

Ek se zyada galti ho sakti hai. Inputs ko mat badalna. Function ke aas paas ka program sahi hai.
