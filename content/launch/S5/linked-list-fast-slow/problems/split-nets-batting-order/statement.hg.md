Batting order `n` players ki linked list hai. **Ise pehle half aur doosre half me kaato, aur har team ke liye do lines print karo: har half ke registration numbers, order me** (ya doosre half me koi na ho to `empty`). `n` odd ho to extra player pehle half ko milta hai, yaani usme `(n + 1) / 2`.

Players `1` se `n` numbered hain (sirf labels). `h` opening batter hai, aur `next[i]` player `i` ke theek baad wala, ya `0` agar `i` aakhir me aata hai. Pehla half net 1 me aur doosra half net 2 me jaata hai, dono batting order me.

`splitHalves(nxt, head)` function likho jo ek `next` link badal kar list **kaate** aur doosre half ka pehla player lautaaye (khaali ho to `0`). List par **ek hi baar** chalo, pehle gine bina, `O(1)` extra memory me. Asli nodes bana sakte ho, ya arrays par hi kaam karo; array wale tareeke me index pointer ka aur `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** `n = 6` par halves 3 aur 3; `n = 7` par 4 aur 3; `n = 1` par 1 aur 0.
