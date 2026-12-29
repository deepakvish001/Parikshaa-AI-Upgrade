Menu me `n` items hain; item `i` `a_i` rupaye ka hai, aur kai items ka daam same hai: kuch 10 rupaye ke, kuch 15 rupaye ke, aur aage. Order me har item **zyada se zyada ek baar** aur total **theek** `k`. Do orders **same** hain agar unki price list same ho: prices `10 5 10` me 10 aur 5 khareedne ke dono tareeke order `5 10` hain.

**Total `k` wala har alag order print karo, phir alag orders ki ginti.**

- Ek line me ek order, prices **badhte** order me.
- Lines **dictionary order** me, prices ko numbers ki tarah milao: `1 1 3`, `1 2 2` se pehle; `2 3`, `5` se pehle.
- Koi order na ho to sirf `0` print karo.

**Sorted** prices par recursive function `buildOrders(a, start, left, cur, out)` likho (Python aur C me: `build_orders`):

- `left = 0` ho to `cur` ek order hai: save karo;
- warna `i` ko `start` se `n − 1` tak chalao aur `a[i]` try karo. `i > start` aur `a[i] = a[i − 1]` ho to `a[i]` skip karo. `a[i] > left` par ruk jao.

25 tak items se `2^25`, 33 million se zyada, sets bante hain. Total `k` wale zyada se zyada 5000 orders hain, aur total `k` tak wali zyada se zyada 100000 alag price lists: jo search same list dobara nahi banata wo tez hai.
