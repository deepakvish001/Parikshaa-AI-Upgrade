Ek hi start se teen samplers se denoise karo, aur gino har ek network ko kitni baar call karta hai.

**`three_walks(x, sigmas, noise, W, b, c)` likho.** `x` `(n, d)`, har row ek photo; `sigmas` `(m + 1,)` girte hue, $\sigma_0 > \sigma_1 > \dots > \sigma_m \ge 0$; `noise` `(m, n, d)`, `noise[i]` `sigmas[i]` wale step ka. Starter ka `look(x, sigma, W, b, c)` poora batch leta hai aur noise guess $\hat\epsilon$ `(n, d)` deta hai. **Score** hai

$$s(x, \sigma) = -\frac{\hat\epsilon(x, \sigma)}{\sigma}$$

Teeno $\sigma_0$ par usi $x$ se shuru.

1. **Shaken walk.** $g_i = \sigma_i^2 - \sigma_{i+1}^2$ aur unit noise $z_i$ ke saath:

$$x \leftarrow x + g_i \, s(x, \sigma_i) + \sqrt{g_i} \, z_i$$

 $\sigma_{i+1} = 0$ ho to noise term chhod do.
2. **Ek nazar.** Neeche wali equation follow karo, har step ke shuru ka slope $\sigma_i$ se $\sigma_{i+1}$ tak poora use karke.

$$\frac{dx}{d\sigma} = -\sigma \, s(x, \sigma)$$

3. **Do nazar.** Walk 2 ka step trial ki tarah lo, trial point par $\sigma_{i+1}$ par slope dekho, phir purane $x$ se dono slopes ke seedhe average se step lo. $\sigma_{i+1} = 0$ ho to doosri nazar nahi: trial point rakho.

**Walks 1, 2 aur 3 ke end points, har ek `(n, d)`, aur teen whole numbers ki list return karo**: har walk `look` kitni baar call karti hai (poore batch par ek call ek ginti). Inputs ko mat badalna.
