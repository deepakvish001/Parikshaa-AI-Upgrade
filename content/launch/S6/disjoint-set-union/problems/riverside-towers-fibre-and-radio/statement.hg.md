Nadi ke kinaare `n` telecom towers ek line me khade hain, number `1` se `n`. Shuru me koi juda nahi. Company do tarah ke orders deti hai:

- `1 l r`: tower `l` se tower `r` tak ke hisse me **fibre bichao**. `l ≤ i < r` wale har padosi jode `i` aur `i + 1` ke beech ek fibre piece lagta hai, **jab tak wahan pehle se fibre piece na ho**. Radio link ko fibre nahi maana jaata.
- `2 a b`: towers `a` aur `b` ke beech ek **radio link** lagao.

Fibre ya radio se, seedhe ya doosron ke zariye, jude towers ek network banate hain.

**Har order ke baad print karo ki us order ne kitne naye fibre pieces bichaye, aur ab kitne networks hain.** Radio order `0` pieces bichata hai.

Function `towerOrders(n, orders)` likho (Python aur C me: `tower_orders`).
