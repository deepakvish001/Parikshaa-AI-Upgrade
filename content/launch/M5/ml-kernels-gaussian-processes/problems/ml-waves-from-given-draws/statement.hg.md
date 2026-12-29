20000 tak rows par kernel ridge se predict karo, jahan saare jodon ki table memory mein nahi aati: kernel ki jagah lehron ka average rakho.

Kernel $k(x, z)$ `d` columns par $h(\delta)$ ka product hai, jahan $\delta$ us column ka farak hai. Teen kinds hain:

- `square`: $h(\delta) = \exp(-\gamma \delta^2)$
- `city`: $h(\delta) = \exp(-\gamma |\delta|)$
- `peak`: $h(\delta) = \frac{1}{1 + \gamma^2 \delta^2}$

Har kind ke liye random frequency $\omega$ ka theek ek continuous probability law hai, 0 ke aas-paas symmetric, jisme

$$\mathbb{E}[\cos(\omega \delta)] = h(\delta) \text{ for every } \delta$$

$F$ uska distribution function hai, $F(w) = P(\omega \le w)$. Tumhe `(D, d)` shape ki table `U` milti hai, 0 aur 1 ke beech ke numbers. Frequency $\omega_{jc}$ wo number hai jiske liye $F(\omega_{jc}) = U_{jc}$. Kernel ki jagah ye aata hai:

$$\hat{k}(x, z) = \frac{1}{D} \sum_{j=1}^{D} \cos(\omega_j \cdot (x - z))$$

jahan $\omega_j$ row $j$ hai. $\hat{K}$ known rows ke beech $\hat{k}$ ki `n` by `n` table ho, to nayi row $x$ ka prediction hai

$$f(x) = \sum_{i=1}^{n} \alpha_i \hat{k}(x, x_i), \quad (\hat{K} + \lambda I) \alpha = y$$

**`wave_predict(X, y, new, kind, gamma, lam, U)` likho.** `X` ka shape `(n, d)`, `y` ki lambai `n`, `new` ka shape `(m, d)`, aur `kind` teen words mein se ek. **`m` predictions return karo.** `y` se koi mean nahi ghatate. Inputs mat badalna.

Standard library ka `statistics.NormalDist().inv_cdf(p)` wo number deta hai jiske neeche standard normal value `p` probability se girti hai.
