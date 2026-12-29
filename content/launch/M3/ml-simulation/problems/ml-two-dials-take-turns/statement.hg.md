Precision matrix wale Gaussian se Gibbs sampling chalao aur sample mean aur covariance lautao.

Target hai

$$p(x) \propto \exp\left(-\frac{1}{2} (x - \mu)^\top L \, (x - \mu)\right)$$

jahan $L$ symmetric positive definite `d × d` matrix hai, yaani inverse covariance.

`c` chains apna apna vector chalati hain. Ek **round** me chain coordinate 0, phir 1, `d - 1` tak update karti hai: naya $x_j$ baaki saare coordinates ke abhi ke haal par uske normal **conditional** se (is round me update hue apni nayi value par). $\mu$, $L$ se mean $m$ aur sd $\sigma$ nikaalo; draw $m + \sigma z$, $z$ input se.

**`turn_dials(mu, L, x, z, skip)` likho.**

- `mu` `(d,)`, `L` `(d, d)`;
- `x` `(c, d)`: row `r` me chain `r` ka start;
- `z` `(T, c, d)`: `z[i, r, j]` round `i`, chain `r`, coordinate `j` ka;
- pehle `skip` rounds chalte hain par gine nahi jaate.

Gine hue har round (0 se `skip` - 1 wale chhod kar) ke baad har chain ko record karo: $N = c \cdot (T - \text{skip})$ points.

**Unka mean `(d,)` aur covariance `(d, d)`, $N$ se divide, return karo.** Inputs ko mat badalna.
