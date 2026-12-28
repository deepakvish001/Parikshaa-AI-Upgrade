Ek purani photo $\sigma$ level ke noise ke neeche chhupi hai. Ek trained network noisy photo $x$ ko dekh kar batata hai ki usme kaunsa unit noise $\hat\epsilon(x, \sigma)$ hai. Isse noisy photos ki log density ki dhalaan, yaani **score**, mil jaata hai:

$$s(x, \sigma) = -\frac{\hat\epsilon(x, \sigma)}{\sigma}$$

Noise levels ghatte hain: $\sigma_0 > \sigma_1 > \dots > \sigma_m \ge 0$. Teen walk ek hi $x$ se level $\sigma_0$ par shuru hote hain aur ek hi network use karte hain.

1. **Hilta walk.** $g_i = \sigma_i^2 - \sigma_{i+1}^2$ aur diye gaye unit noise $z_i$ ke saath ek kadam hai

$$x \leftarrow x + g_i \, s(x, \sigma_i) + \sqrt{g_i} \, z_i$$

   Agar $\sigma_{i+1} = 0$ ho, to noise wala hissa chhod do.
2. **Shaant walk, ek nazar.** Ye neeche ki bina noise wali equation par chalta hai. Har kadam apni shuruaat ki dhalaan $dx/d\sigma$ ko $\sigma_i$ se $\sigma_{i+1}$ tak poore raaste ke liye leta hai.

$$\frac{dx}{d\sigma} = -\sigma \, s(x, \sigma)$$

3. **Shaant walk, do nazar.** Walk 2 ka kadam trial ke taur par lo, trial point par level $\sigma_{i+1}$ par dobara dekho, phir purane $x$ se dono dhalaan ke seedhe average ke saath asli kadam lo. Agar $\sigma_{i+1} = 0$ ho, to doosri nazar nahi hoti: trial point hi rakho.

**`three_walks(x, sigmas, noise, W, b, c)` likho.** `x` ka shape `(n, d)` hai, har row ek photo; `sigmas` ka shape `(m + 1,)`; `noise` ka shape `(m, n, d)`, aur `noise[i]` us kadam ka hai jo `sigmas[i]` se shuru hota hai. Starter network `look(x, sigma, W, b, c)` deta hai, jo poora batch leta hai aur `(n, d)` shape lautata hai.

Chaar cheezein return karo: walk 1, 2 aur 3 ke aakhri points, har ek ka shape `(n, d)`, aur teen whole numbers ki list: har walk `look` ko kitni baar bulata hai. Poore batch par ek call ek hi gina jaata hai. Inputs ko mat badalna.
