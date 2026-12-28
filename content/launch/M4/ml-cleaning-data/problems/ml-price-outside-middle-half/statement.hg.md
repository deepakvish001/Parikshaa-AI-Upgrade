Nagpur ki ek kirana chain apne saare daam ek table mein rakhti hai: har dukaan ki ek row, har item ka ek column. Daam tab **ajeeb** hai jab wo **apne hi item** ke daamon ke beech wale aadhe hisse se bahut bahar ho.

Ek item ke liye uske $n$ daam sort karo, $x_0 \le x_1 \le \dots \le x_{n-1}$. Hissa $q$ ka quartile jagah $p = q \cdot (n - 1)$ par hota hai. $p$ poora number na ho to dono padosiyon ke beech seedhi line mein chalo: $j$ agar $p$ ka poora hissa hai, to

$$Q(q) = x_j + (p - j) \cdot (x_{j+1} - x_j)$$

$Q_1 = Q(0.25)$, $Q_3 = Q(0.75)$ aur diye hue number $k$ se do baad (fence) bante hain:

$$\text{low} = Q_1 - k \cdot (Q_3 - Q_1), \qquad \text{high} = Q_3 + k \cdot (Q_3 - Q_1)$$

Daam ajeeb hai jab wo `low` se **neeche** ya `high` se **upar** ho. Fence ke barabar daam theek hai.

Editor mein kisi ka likha hua program hai. Wo bina error ke chalta hai, par maalik ki do shikayatein hain:

- namak har jagah lagbhag Rs 20 ka hai; ek dukaan ne Rs 90 likh diya, aur list kuch nahi kehti;
- ek hi item wali table, jiska daam har dukaan mein barabar hai, usmein saari dukaanein list mein aa jaati hain.

**Galtiyan dhoondo aur `odd_prices(table, k)` ko theek karo.** `table` 2-D float array hai, $n$ rows aur $c$ columns wala. Teen arrays return karo: `low` aur `high`, har column ka ek number, aur `odd`, `True` aur `False` ki table jiska shape `table` jaisa ho. `table` ko mat badalna.
