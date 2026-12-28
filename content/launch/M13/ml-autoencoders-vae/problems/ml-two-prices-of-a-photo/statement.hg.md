Ek studio purani photos theek karta hai. Usne `R` models (**runs**) train kiye aur sabko unhi `n` photos par jaancha, har photo mein `d` pixels. Ek photo ke liye run do keemat deta hai, dono nats mein (natural log).

**Tasveer ki keemat.** Run har pixel $j$ ke liye ek raw score $l_j$ (logit) deta hai. Uska brightness ka andaaza $p_j = 1 / (1 + e^{-l_j})$ hai, aur asli brightness $x_j$ 0 aur 1 ke beech hai.

$$\text{rec} = -\sum_{j=1}^{d} \left( x_j \log p_j + (1 - x_j) \log(1 - p_j) \right)$$

**Code ki keemat.** Run photo ke code ko `k` means $\mu_i$ aur `k` log variances $v_i$ (variance ka natural log) se batata hai. Keemat is Gaussian ki standard Gaussian se KL divergence hai:

$$\text{kl} = \frac{1}{2} \sum_{i=1}^{k} \left( \mu_i^2 + e^{v_i} - v_i - 1 \right)$$

Weight $\beta \ge 0$ ke liye run ka **loss** `n` photos par $\text{rec} + \beta \cdot \text{kl}$ ka mean hai. Run ka **ELBO** (evidence lower bound) photos par $-(\text{rec} + \text{kl})$ ka mean hai, $\beta$ chahe kuch bhi ho.

**`weigh_runs(x, logits, mu, logvar, betas)` likho.** Shapes hain `x`: `(n, d)`, `logits`: `(R, n, d)`, `mu` aur `logvar`: `(R, n, k)`, `betas`: `(b,)`. Teen arrays return karo:

- har run ka ELBO, shape `(R,)`;
- har beta ke liye sabse kam loss wale run ka number, 0 se ginkar, shape `(b,)`;
- har beta ke liye us run ka loss, shape `(b,)`.

Sabse kam loss se `1e-9` tak door wale loss barabar maane jaate hain, aur tab sabse chhota run number jeetta hai. Scores ka size 1000 tak ho sakta hai, aur jawab tab bhi sahi hona chahiye.
