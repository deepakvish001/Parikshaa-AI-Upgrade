Ek weather office `n` rows se kernel ke zariye predict karna chahta hai, par `n` 20000 tak ho sakta hai aur saare jodon ki table memory mein nahi aati. Isliye kernel ki jagah lehron ka average lete hain.

Kernel $k(x, z)$ `d` columns par ek function $h(\delta)$ ka product hai, jahan $\delta$ us column ka farq hai. Teen kinds hain:

- `square`: $h(\delta) = \exp(-\gamma \delta^2)$
- `city`: $h(\delta) = \exp(-\gamma |\delta|)$
- `peak`: $h(\delta) = \frac{1}{1 + \gamma^2 \delta^2}$

Har kind ke liye random frequency $\omega$ ka theek ek continuous probability law hai, 0 ke dono taraf symmetric, jisme

$$\mathbb{E}[\cos(\omega \delta)] = h(\delta) \text{ for every } \delta$$

$F$ uska distribution function hai, $F(w) = P(\omega \le w)$. Tumhe shape `(D, d)` ki table `U` milti hai jisme 0 aur 1 ke beech ke numbers hain. Frequency $\omega_{jc}$ wo number hai jiske liye $F(\omega_{jc}) = U_{jc}$. Kernel ki jagah ye aata hai:

$$\hat{k}(x, z) = \frac{1}{D} \sum_{j=1}^{D} \cos(\omega_j \cdot (x - z))$$

jahan $\omega_j$ row $j$ hai. $\hat{K}$ jaani hui rows ke beech $\hat{k}$ ki `n` by `n` table ho, to nayi row $x$ ki prediction hai

$$f(x) = \sum_{i=1}^{n} \alpha_i \hat{k}(x, x_i), \quad (\hat{K} + \lambda I) \alpha = y$$

**`wave_predict(X, y, new, kind, gamma, lam, U)` likho.** `X` ki shape `(n, d)` hai, `y` ki length `n`, `new` ki shape `(m, d)`, aur `kind` in teen words mein se ek hai. `m` predictions return karo. `y` se koi mean nahi hataya jaata. Inputs ko mat badalna.

Python ki standard library ka `statistics.NormalDist().inv_cdf(p)` use kar sakte ho: ye wo number deta hai jiske neeche standard normal value probability `p` se aati hai. Function ke aas paas ka program cases padhta hai aur result print karta hai.
