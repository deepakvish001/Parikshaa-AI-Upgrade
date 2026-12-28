Kisi jawaab ka **log-ratio** tune ho rahe model ki log-probability minus frozen old model ki log-probability hai. Ek help desk ke paas do tarah ka feedback hai, aur har ek ke liye ek loss.

**Tareeka 1: pairs.** Pair $i$ mein chune hue jawaab ka log-ratio $g_i$ hai aur doosre ka $b_i$. Gap $g_i - b_i$ ko ek target tak pahunchna hai, aur usse aage nahi bhaagna:

$$l_i = \left( g_i - b_i - \frac{1}{2\tau} \right)^2$$

**Tareeka 2: akele jawaab.** Jawaab $j$ ka log-ratio $u_j$ hai aur ek thumb: up ke liye 1, down ke liye 0. Zero ka nishaan $z$ `other` se aata hai, jo kuch alag jawaabon ke log-ratios hain:

$$z = \max(0, \text{mean}(\text{other}))$$

$\sigma(x) = 1 / (1 + \exp(-x))$ ke saath thumb up aur thumb down ke loss ye hain:

$$l_j = \lambda \cdot (1 - \sigma(\beta (u_j - z))), \quad l_j = 1 - \sigma(\beta (z - u_j))$$

`ups` aur `downs` dono thumbs ki ginti hai. Up ka weight $\lambda = c \cdot \text{downs} / \text{ups}$ hai. Agar koi ek ginti 0 ho, to $\lambda = 1$.

**`two_ways(good, bad, tau, ratio, thumb, other, beta, c)` likho** aur chaar cheezein return karo:

1. pairs par $l_i$ ka mean,
2. har pair ke liye slope $\frac{\partial l_i}{\partial g_i}$,
3. saare akele jawaabon par $l_j$ ka mean (unki ginti se divide karo, weights se nahi),
4. har akele jawaab ke liye slope $\frac{\partial l_j}{\partial u_j}$, jab $z$ aur $\lambda$ ko fixed maana jaaye.

Slope us item ke apne loss ka hai, mean ka nahi. Inputs ko mat badalna.
