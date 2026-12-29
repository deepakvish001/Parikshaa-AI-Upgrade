**Har order ke baad print karo ki us order ne kitne naye fibre pieces bichaye, aur ab kitne networks hain.** Radio order `0` pieces bichata hai.

`n` towers ek line me hain, number `1` se `n`, shuru me koi juda nahi. Do tarah ke orders hain:

- `1 l r`: tower `l` se tower `r` tak **fibre bichao**. `l ≤ i < r` wale har padosi jode `i` aur `i + 1` ke beech ek fibre piece lagta hai, **jab tak wahan pehle se fibre piece na ho**. Radio link fibre nahi maana jaata.
- `2 a b`: towers `a` aur `b` ke beech **radio link** lagao.

Fibre ya radio se, seedhe ya doosron ke zariye, jude towers ek network hain.

`towerOrders(n, orders)` likho (Python aur C me: `tower_orders`).
