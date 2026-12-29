Do preference losses aur unke slopes nikaalo: ek answer pairs ka (IPO jaisa) aur ek akele thumbs up ya down ka (KTO jaisa).

Jawab ka **log-ratio** tune ho rahe model ki log-probability minus frozen purane model ki hai.

**Tareeka 1: pairs.** Pair $i$ me chune jawab ka log-ratio $g_i$ aur doosre ka $b_i$ hai. Gap $g_i - b_i$ ko target tak pahunchna chahiye, usse aage nahi:

$$l_i = \left( g_i - b_i - \frac{1}{2\tau} \right)^2$$

**Tareeka 2: akele jawab.** Jawab $j$ ka log-ratio $u_j$ aur ek thumb hai: up ke liye 1, down ke liye 0. Zero mark $z$, `other` se aata hai, kuch alag jawabon ke log-ratios:

$$z = \max(0, \text{mean}(\text{other}))$$

$\sigma(x) = 1 / (1 + \exp(-x))$ ke saath thumb up aur thumb down ke losses hain

$$l_j = \lambda \cdot (1 - \sigma(\beta (u_j - z))), \quad l_j = 1 - \sigma(\beta (z - u_j))$$

`ups` aur `downs` dono thumbs ki ginti hain. Up ka weight $\lambda = c \cdot \text{downs} / \text{ups}$ hai. Koi ginti 0 ho to $\lambda = 1$.

**`two_ways(good, bad, tau, ratio, thumb, other, beta, c)` likho** aur chaar cheezein return karo:

1. pairs par $l_i$ ka mean,
2. har pair ke liye slope $\frac{\partial l_i}{\partial g_i}$,
3. saare akele jawabon par $l_j$ ka mean (unki ginti se bhaag do, weights se nahi),
4. har akele jawab ke liye slope $\frac{\partial l_j}{\partial u_j}$, $z$ aur $\lambda$ fixed rakhkar.

Slope item ke apne loss ka hota hai, mean ka nahi. Inputs ko mat badalna.
