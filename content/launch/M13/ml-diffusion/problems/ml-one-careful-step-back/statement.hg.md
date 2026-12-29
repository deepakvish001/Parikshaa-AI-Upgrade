DDPM reverse process din `T` se din 1 tak chalao, aur har step par clean guess ko clip karo.

**`walk_back(x, A, c, betas, noise)` likho.** `x` `(N, D)`: din `T` ki photos. `A` `(D, D)`, `c` `(D,)`, `betas` `(T,)`, `betas[0]` din 1 ka. `noise` `(T, N, D)`: `noise[t - 1]` din `t` ka hai.

$\beta_t$ din $t$ par khoya hissa hai; $s_t = (1 - \beta_1)(1 - \beta_2) \cdots (1 - \beta_t)$, aur $s_0 = 1$.

Din $t$ par, photos $x$ ke saath:

1. $e = \text{guess}(x, t)$. Starter ka `guess_noise(x, day, T, A, c)` `x @ A + day / T * c` deta hai.
2. Clean guess:

$$g = \frac{x - \sqrt{1 - s_t} \cdot e}{\sqrt{s_t}}$$

3. $g$ ke har number ko -1 se 1 ki range mein clip karo; ise $\hat{g}$ kaho.
4. Din $t - 1$ ki photo ka mean:

$$m = \frac{\sqrt{s_{t-1}} \cdot \beta_t}{1 - s_t} \cdot \hat{g} + \frac{\sqrt{1 - \beta_t} \cdot (1 - s_{t-1})}{1 - s_t} \cdot x$$

5. Din $t - 1$ ki photo $m + \sqrt{\beta_t} \cdot z_t$ hai, $z_t$ din $t$ ka diya noise. **Din 1 par noise mat jodo** (`noise[0]` use nahi karna).

**Din 1 ke step ke baad ki photos `(N, D)`, aur `wildest` `(T,)` return karo**: `wildest[t - 1]` din `t` ke clean guess ki poore batch mein sabse badi absolute value hai, clipping se **pehle**. Inputs ko mat badalna.
