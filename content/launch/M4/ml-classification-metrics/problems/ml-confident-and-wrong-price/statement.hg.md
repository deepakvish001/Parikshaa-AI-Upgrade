Log loss, Brier score aur sabse zyada log loss wali row lautao.

`p` predicted chance hai aur `y` nateeja hai: hua to 1, warna 0. Dono ke liye chhota behtar:

$$\text{Brier} = \frac{1}{n} \sum_{i} (p_i - y_i)^2$$

Log loss ke liye har $p_i$ ko `eps` se `1 - eps` me clip karo, $c_i$ milta hai. $y_i = 1$ ho to $q_i = c_i$, warna $1 - c_i$:

$$\text{log loss} = \frac{1}{n} \sum_{i} -\log q_i$$

**`price_of_chances(prob, happened, eps)` likho.** `prob` 1-D float array, `happened` 0 aur 1 ka 1-D array.

**Log loss, Brier score (bina clip wale `p`) aur sabse mehngi row ka index (0 se) return karo.** `0.000000001` se kam farak wale $q$ tie: **sabse chhota** index. Inputs ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
