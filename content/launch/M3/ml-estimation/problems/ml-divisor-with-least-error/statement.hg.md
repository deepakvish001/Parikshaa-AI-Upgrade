Wo divisor `c` dhundo jisse variance estimator ka mean squared error sabse kam ho.

`values` `m` readings ki poori list hai, har jagah barabar likely. Uska **true variance** $\sigma^2$ uske mean se mean squared gap hai (divisor `m`). `n` readings $X_1, \dots, X_n$ independently, repeats ke saath, nikali jaati hain:

$$S = \sum_{i=1}^{n} (X_i - \bar{X})^2, \qquad V_c = \frac{S}{c}$$

Wo positive real $c$ dhundo jisse ye sabse chhota ho:

$$\text{error}(c) = \mathbb{E}\left[(V_c - \sigma^2)^2\right]$$

**`best_divisor(values, n)` likho.** `values` lambai `m` ka 1-D float array hai.

**Chaar numbers return karo:** $c$; bias $\mathbb{E}[V_c] - \sigma^2$; $V_c$ ka variance; aur error. Expectations saare draws par exact, simulation nahi. Saari values barabar hon to har $c$ perfect: `n - 1`, 0, 0, 0 return karo. Inputs ko mat badalna.
