Odd prices dhoondhne wala program theek karo: price **odd** tab hai jab wo **apne item** (column) ke prices ke beech wale aadhe hisse se bahut bahar ho. Table mein har dukaan ki ek row aur har item ka ek column hai.

Ek item ke $n$ prices sort karo, $x_0 \le x_1 \le \dots \le x_{n-1}$. Share $q$ ka quartile $p = q \cdot (n - 1)$ jagah par hota hai. $p$ poora number na ho to dono padosiyon ke beech seedhi line par jao: $j$ agar $p$ ka poora hissa hai,

$$Q(q) = x_j + (p - j) \cdot (x_{j+1} - x_j)$$

$Q_1 = Q(0.25)$, $Q_3 = Q(0.75)$ aur diye number $k$ se do fences banti hain:

$$\text{low} = Q_1 - k \cdot (Q_3 - Q_1), \qquad \text{high} = Q_3 + k \cdot (Q_3 - Q_1)$$

Price odd hai jab wo `low` se **neeche** ya `high` se **upar** ho. Fence ke barabar price theek hai.

Editor wala program bina error ke chalta hai, par:

- namak har jagah lagbhag Rs 20 ka hai; ek dukaan ne Rs 90 type kiya, aur list kuch nahi batati;
- jis table mein ek hi item hai aur wo har dukaan mein same daam ka hai, usme saari dukaanein list ho jaati hain.

**Galtiyan dhoondho aur `odd_prices(table, k)` theek karo.** `table` 2-D float array hai jisme $n$ rows aur $c$ columns hain. **Teen arrays return karo:** `low` aur `high`, har column ka ek number, aur `odd`, `table` ke shape wali `True` aur `False` ki table. `table` ko mat badalna.
