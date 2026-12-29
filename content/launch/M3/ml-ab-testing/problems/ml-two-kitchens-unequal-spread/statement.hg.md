Har column ke liye alag spread wale do samples ke beech Welch ka t-statistic aur degrees of freedom nikaalo.

Kitchen A ne `n1` orders bheje aur kitchen B ne `n2`; har order ki ek row, har metric ka ek column. **Har kitchen apna spread rakhti hai.**

Ek metric ke liye, means $\bar{a}$, $\bar{b}$ aur sample variances $s_a^2$, $s_b^2$ (denominator $n - 1$) lekar:

$$e_a = \frac{s_a^2}{n_1} \qquad e_b = \frac{s_b^2}{n_2}$$

$$t = \frac{\bar{a} - \bar{b}}{\sqrt{e_a + e_b}}$$

$$df = \frac{(e_a + e_b)^2}{\frac{e_a^2}{n_1 - 1} + \frac{e_b^2}{n_2 - 1}}$$

**`gap_per_metric(a, b)` likho.** `a` ki shape `(n1, k)`, `b` ki `(n2, k)`.

**Lambai `k` ke do arrays return karo: saare `t` aur saare `df`.** Kisi column me `a` ki saari values barabar hon **aur** `b` ki bhi, to `t` aur `df` dono `0`, chahe means alag hon. Inputs ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
