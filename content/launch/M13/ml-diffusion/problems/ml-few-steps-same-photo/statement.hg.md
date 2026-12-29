Diffusion model ke din `T` se photos restore karo, sirf `K` dinon par model chalakar (noise knob wala DDIM).

**`few_steps(x, A, c, share, K, eta, noise)` likho.** `x` `(N, D)`: din `T` ki photos. `A` `(D, D)`, `c` `(D,)`. `share` `(T,)`: `share[0]` din 1 ka hai. `eta` `(N,)`, 0 se 1. `noise` `(K, N, D)`: `noise[0]` pehle jump ka, `noise[1]` doosre ka, aur aage.

**Din.** Stops hain

$$d_j = \left\lceil \frac{j \cdot T}{K} \right\rceil, \quad j = K, K-1, \ldots, 1$$

($\lceil \cdot \rceil$ upar round karta hai.) $d_1$ ke baad din 0, saaf photo. $s_t$ din $t$ ke baad bacha share hai; $s_0 = 1$.

Din $a$ se pehle din $b$ tak **ek jump**, photos $x$ ke liye:

- $e = \text{guess}(x, a)$, noise guess. Starter ka `guess_noise(x, day, T, A, c)` `x @ A + day / T * c` deta hai; `day` asli din hai.
- Clean guess (clip nahi):

$$g = \frac{x - \sqrt{1 - s_a} \cdot e}{\sqrt{s_a}}$$

- Naye noise ka spread:

$$\sigma = \eta \cdot \sqrt{\frac{1 - s_b}{1 - s_a}} \cdot \sqrt{1 - \frac{s_a}{s_b}}$$

- Nayi photo = $\sqrt{s_b}\, g$ + $e$ ka **ek non-negative multiple** + $\sigma z$, jahan $z$ fresh noise hai. Multiple aisa chuno ki purane aur naye noise ka milkar variance theek $1 - s_b$ ho ($e$ aur $z$ independent, variance 1).

**Saaf photos `(N, D)` return karo.** Inputs ko mat badalna.
