Handwriting par kaam karne wali ek lab ne `m` methods train kiye, har ek ko seed `0` se `s - 1` tak har seed ke saath ek baar. Same seed wale runs ka data split aur shuffle bhi same hai, isliye kuch seeds sab methods ke liye aasaan hain aur kuch sab ke liye mushkil. Kuch runs crash ho gaye aur unka score nahi hai.

`n` numbers ke liye, jinka mean $\bar{x}$ hai, lab sample standard deviation aur 95% interval leti hai:

$$sd = \sqrt{\frac{1}{n-1} \sum_{i=1}^{n} (x_i - \bar{x})^2}, \quad half = T(n-1) \cdot \frac{sd}{\sqrt{n}}$$

Interval $\bar{x} - half$ se $\bar{x} + half$ tak jaata hai. $T(d)$ ek chhoti chhapi hui table se aata hai. Agar `d` table mein nahi hai to `d` se **neeche ke sabse bade likhe number** ki entry lo. `n = 1` ya `n = 0` par koi interval nahi hota: `sd` aur `half` dono `-1` batane hain.

- **Har method ke liye** uske apne poore hue runs par $\bar{x}$, `sd` aur `half` batao.
- **Har claim** "method `a`, method `b` se behtar hai" ke liye wo seeds lo jin par **dono** poore hue, aur har ek par difference: `a` ka score minus `b` ka score. Aise seeds ki ginti, mean difference (aisa seed na ho to `0`) aur uska `half` batao. Verdict `1` (sahi) hai agar poora interval 0 se upar hai, `-1` (ulta sahi hai) agar poora 0 se neeche hai, aur `0` (saabit nahi) baaki haalat mein ya interval na hone par.

**`check_wins(score, ran, df, tval, claims)` likho.** `score` aur `ran` ka shape `(m, s)` hai: poore number wale scores, aur `True` jahan run poora hua (baaki jagah `score` mein 0 hai). `df` (badhta hua, 1 se shuru) aur `tval` chhapi hui table hain. `claims` ka shape `(c, 2)` hai jisme rows `a`, `b` hain. Do float arrays return karo: methods ke liye shape `(m, 3)`, aur claims ke liye shape `(c, 4)`. Inputs ko mat badalna.
