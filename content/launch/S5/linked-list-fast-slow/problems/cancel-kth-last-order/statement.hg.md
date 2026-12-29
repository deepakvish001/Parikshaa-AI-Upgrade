Dukaan ki order slips ek linked list hain. **Har book me aakhir se `k`-th order hatao aur bache orders ke amounts pehle se aakhri tak print karo, ya kuch na bache to `empty`.** `k = 1` aakhri order hai aur `k = n` pehla.

Orders `1` se `n` numbered hain (sirf labels). `h` pehla order hai, aur `next[i]` order `i` ke theek baad likha order, ya `0` agar `i` aakhri hai.

`removeKthFromEnd(nxt, head, k)` function likho jo wo order **sirf `next` links badal kar** hataaye aur uske baad ka pehla order lautaaye (koi na ho to `0`). List par **ek hi baar** chalo, pehle gine bina, `O(1)` extra memory me. Asli nodes bana sakte ho, ya arrays par hi kaam karo; array wale tareeke me index pointer ka aur `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** `k` hamesha 1 aur `n` ke beech hai. `k = n` ho to pehla order hi cancel hota hai aur list doosre se shuru hoti hai.
