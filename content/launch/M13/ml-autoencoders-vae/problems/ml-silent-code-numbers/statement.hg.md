Variational autoencoder mein kuch code numbers bekaar ho jaate hain. `k` code numbers mein se har ek ka KL price nikaalo aur uski state batao.

**`listen_to_code(mu, logvar, kl_line, var_line)` likho.** `mu` aur `logvar` ka shape `(n, k)` hai. Photo `i` aur code number `j` ke liye network ek bell curve deta hai jiska mean $\mu_{ij}$ aur variance $\sigma_{ij}^2$ hai; `logvar` mein $\log \sigma^2$ hai.

Pehle `logvar` ki har value ko `-20` se `10` ki range mein lao: neeche wali `-20` ban jaaye, upar wali `10`.

Price standard curve $N(0, 1)$ (mean 0, variance 1, natural) se Kullback-Leibler divergence hai (natural log):

$$\text{KL}_{ij} = \mathbb{E}\left[ \log \frac{q_{ij}(z)}{p(z)} \right]$$

$q_{ij}$ photo ki apni curve hai, $p$ standard wali, aur $z$, $q_{ij}$ se draw hota hai. Iska exact closed form use karo.

Code number `j` ki state:

- `0`, **silent**: photos par $\text{KL}_{ij}$ ka mean `kl_line` se kam.
- `1`, **stuck**: silent nahi, par photos par $\mu_{ij}$ ka variance (`n` se divide, `ddof = 0`) `var_line` se kam.
- `2`, **working**: baaki sab.

**Har code number ka mean KL, shape `(k,)`, aur states, shape `(k,)`, return karo.** Inputs ko mat badalna.
