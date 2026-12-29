Is mahine ke kharch ko experiment se pehle ke numbers se adjust karo aur gap, uska standard error aur variance cut batao.

$y$ is mahine ka kharch hai; $x_1, \dots, x_K$ random draw se pehle ke numbers. **Calmed** value:

$$c = y - \theta_1 (x_1 - \bar{x}_1) - \dots - \theta_K (x_K - \bar{x}_K)$$

$\bar{x}_k$ **saare** customers ka mean. Dono groups ke liye same $\theta$, aisa chuno ki calmed values apne **group ke** mean ke sabse paas hon: saare customers par squared doori ka jod sabse chhota. Jo number kisi group ke andar nahi badalta uska weight 0.

**`calmer_gap(before, now, new_page)` likho.** `before` `(n, K)`, `now` `(n,)`, `new_page` 0/1, shape `(n,)`.

**Teen numbers return karo:**

1. **gap**: naye page ka mean $c$ minus purane ka;
2. uska **standard error** $\sqrt{\frac{s_{new}^2}{n_{new}} + \frac{s_{old}^2}{n_{old}}}$, $s^2$ group me $c$ ka sample variance (denominator $n - 1$);
3. **cut**: 1 minus (ye SE / $y$ wala SE)², ya $y$ wala SE 0 ho to 0.

Inputs ko mat badalna.
