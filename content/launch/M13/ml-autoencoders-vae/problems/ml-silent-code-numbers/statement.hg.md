Ek network har photo ko `k` code numbers se batata hai. Photo `i` aur code number `j` ke liye wo ek value nahi, balki ek bell curve deta hai jiska mean $\mu_{ij}$ aur variance $\sigma_{ij}^2$ hai. Training mein har us bell curve ki keemat lagti hai jo standard wale $N(0, 1)$, yaani mean 0 aur variance 1, se alag ho. Ye keemat Kullback-Leibler divergence hai, natural logarithm ke saath:

$$\text{KL}_{ij} = \mathbb{E}\left[ \log \frac{q_{ij}(z)}{p(z)} \right]$$

Yahan $q_{ij}$ photo ke apne bell curve ki density hai, $p$ standard wale ki density hai, aur $z$ $q_{ij}$ se nikala jaata hai. Do bell curves ke liye is mean ki exact value hai jisme koi sum ya integral nahi bachta.

Aalsi network kuch code numbers ko bekaar kar deta hai. Har code number `j` ki state batch se tay karo:

- `0`, **silent**: photos par $\text{KL}_{ij}$ ka mean `kl_line` se kam hai. Photo koi bhi ho, curve standard wala hi hai.
- `1`, **stuck**: silent nahi hai, par photos par $\mu_{ij}$ ka variance `var_line` se kam hai. Keemat lag rahi hai, par curve har photo ke liye ek hi jagah baitha hai. Ye variance `n` se divide hota hai (`ddof = 0`).
- `2`, **working**: baaki sab.

**`listen_to_code(mu, logvar, kl_line, var_line)` likho.** `mu` aur `logvar` ki shape `(n, k)` hai, aur `logvar` mein $\log \sigma^2$ hai. Training ke shuru mein ye bahut bada ya chhota ho sakta hai, isliye pehle `logvar` ki har value ko `-20` se `10` ki range mein lao: jo neeche hai wo `-20` ban jaata hai, jo upar hai wo `10`. Har code number ka mean KL, shape `(k,)`, aur states, shape `(k,)`, return karo. Inputs ko mat badalna.
