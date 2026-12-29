Same `n` photos (har ek `d` pixels) par `R` trained models (**runs**) compare karo: har run ka ELBO aur har weight $\beta$ ke liye best run nikaalo.

**`weigh_runs(x, logits, mu, logvar, betas)` likho.** Shapes: `x` `(n, d)`, `logits` `(R, n, d)`, `mu` aur `logvar` `(R, n, k)`, `betas` `(b,)`.

Ek photo aur ek run ke liye, dono natural log mein:

**Picture price.** $l_j$ pixel $j$ ke liye run ka logit hai, $p_j = 1 / (1 + e^{-l_j})$, aur asli brightness $x_j$ 0 aur 1 ke beech hai.

$$\text{rec} = -\sum_{j=1}^{d} \left( x_j \log p_j + (1 - x_j) \log(1 - p_j) \right)$$

**Code price.** Means $\mu_i$ aur log variances $v_i$ wale Gaussian ka standard Gaussian se KL divergence:

$$\text{kl} = \frac{1}{2} \sum_{i=1}^{k} \left( \mu_i^2 + e^{v_i} - v_i - 1 \right)$$

$\beta \ge 0$ ke liye run ka **loss** photos par $\text{rec} + \beta \cdot \text{kl}$ ka mean hai. Uska **ELBO** photos par $-(\text{rec} + \text{kl})$ ka mean hai, $\beta$ kuch bhi ho.

**Teen arrays return karo:**

- har run ka ELBO, `(R,)`;
- har beta ke liye sabse chhote loss wala run, 0 se, `(b,)`;
- har beta ke liye us run ka loss, `(b,)`.

Sabse chhote se `1e-9` ke andar wale losses barabar hain; sabse chhota run number jeetta hai. Logits size mein 1000 tak ho sakte hain, jawab tab bhi sahi hona chahiye.
