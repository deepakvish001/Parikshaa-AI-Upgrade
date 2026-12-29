Coaches ki rake engine ke paas se shuru hone wali linked list hai. **Har rake se middle coach hatao aur bache coaches ke codes engine se ant tak print karo, ya kuch na bache to `empty`.**

Coaches `1` se `n` numbered hain (sirf labels). Engine ke paas wala coach place 1 par hai, uske peechhe wala place 2 par, aur aage isi tarah. `h` engine ke paas wala coach hai, aur `next[i]` coach `i` ke theek peechhe wala, ya `0` agar `i` aakhri hai.

Coaches even hon to do middle hote hain: **pehla** wala lo, jo engine ke paas hai. Yaani hataya coach place `(n + 1) / 2` (integer division) par hai.

`deleteMiddle(nxt, head)` function likho jo use **sirf `next` links badal kar** hataaye aur uske baad engine ke paas wala coach lautaaye (koi na ho to `0`). List par **ek hi baar** chalo, `O(1)` extra memory me. Asli nodes bana sakte ho, ya arrays par hi kaam karo; array wale tareeke me index pointer ka aur `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** `n = 2` par engine ke paas wala coach hi hat-ta hai, aur jawab doosre coach se shuru hota hai.
