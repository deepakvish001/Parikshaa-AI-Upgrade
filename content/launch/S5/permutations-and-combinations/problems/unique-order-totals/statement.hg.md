Kolkata ke ek college ki canteen ke menu board par `n` items hain, aur item `i` ka daam `a_i` rupaye hai. Kai items ka daam **same** hai: 10 rupaye ke kai snacks hain, 15 ke kai, aur aise hi. Rohit ke hostel group ke paas **theek** `k` rupaye ka ek coupon hai, aur coupon tabhi chalta hai jab bill theek `k` ho.

Order board ke items ka ek set hai, har item **zyada se zyada ek baar**, jiske daamon ka jod theek `k` ho. Rohit ko sirf bill ke daamon se matlab hai. To do orders **same** hain agar unki daamon ki list same hai, chahe wo alag items use karein. Daam `10 5 10` ke saath, orders "pehla 10 aur 5" aur "doosra 10 aur 5" dono order `5 10` hi hain.

**Total `k` waala har alag order print karo, phir alag orders ki ginti.**

- Har order apni line par print karo, uske daam **badhte** kram me, spaces ke saath.
- Lines **dictionary order** me print karo: do lines ko daam-daam karke, numbers ki tarah, compare karo, aur pehla alag daam faisla karta hai. To `1 1 3`, `1 2 2` se pehle aata hai, aur `2 3`, `5` se pehle.
- Orders ke baad ek line me unki ginti print karo. Agar koi order nahi hai, to sirf `0` print karo.

Ek recursive function `buildOrders(a, start, left, cur, out)` likho (Python aur C me: `build_orders`) jo **sorted** daamon par kaam karta hai:

- base case `left = 0` hai: `cur` ek order hai, use save karo;
- warna `i` ko `start` se `n − 1` tak loop karo aur `a[i]` ko `cur` ka agla item bana kar try karo. `a[i]` ko skip karo jab `i > start` aur `a[i] = a[i − 1]`. Loop rok do jab `a[i] > left`.

Menu me 25 tak items hain, to items ke `2^25`, 33 million se zyada, sets ho sakte hain. Tests vaada karte hain ki zyada se zyada 5000 orders ka total `k` hai, aur zyada se zyada 100000 alag daam-lists ka total zyada se zyada `k` hai: jo search ek hi daam-list kabhi do baar nahi banati wo tez hai, aur jo items ka har set try karti hai wo nahi.
