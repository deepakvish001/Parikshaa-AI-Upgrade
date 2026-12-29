Common seeds par 95% intervals se check karo ki "method a, method b se behtar" wale kaunse claims tikte hain.

**`check_wins(score, ran, df, tval, claims)` likho.** `score`, `ran` `(m, s)`: seeds `0` se `s - 1` par `m` methods ke whole-number scores, aur run poora hua to `True` (warna `score` mein 0). Ek seed ke runs same data split aur shuffle share karte hain. `df` (badhta, 1 se shuru) aur `tval` chhapi table. `claims` `(c, 2)`, rows `a`, `b`.

Mean $\bar{x}$ wale `n` numbers ke liye:

$$sd = \sqrt{\frac{1}{n-1} \sum_{i=1}^{n} (x_i - \bar{x})^2}, \quad half = T(n-1) \cdot \frac{sd}{\sqrt{n}}$$

Interval: $\bar{x} - half$ se $\bar{x} + half$. `d` table mein na ho to $T(d)$ us **sabse bade listed number jo `d` se chhota ho** ki entry. `n = 1` ya `n = 0` par interval nahi: `sd`, `half` dono `-1`.

- **Har method:** uske poore runs par $\bar{x}$, `sd`, `half`.
- **Har claim:** jin seeds par **dono** poore hue, wahan `a` minus `b` ka score. Seeds ki ginti, mean difference (koi na ho to `0`), uska `half`, aur verdict: poora interval 0 se upar to `1`, poora neeche to `-1`, warna ya bina interval `0`.

**Methods ke liye `(m, 3)` aur claims ke liye `(c, 4)` return karo.** Inputs ko mat badalna.
