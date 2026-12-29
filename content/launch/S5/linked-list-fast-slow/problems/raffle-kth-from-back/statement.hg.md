Raffle ticket wale log ek line me khade hain, jo ek linked list hai. **Har line ke liye peechhe se `k`-th aadmi ka ticket number print karo, ya line me `k` se kam log hon to `none`.** `k = 1` aakhri aadmi hai, `k = 2` uske theek aage wala.

Log `1` se `n` numbered hain (sirf labels). `h` sabse aage wala aadmi hai, aur `next[i]` aadmi `i` ke theek peechhe wala, ya `0` agar `i` aakhri hai.

`kthFromEnd(nxt, head, k)` function likho jo wo aadmi lautaaye, ya koi na ho to `0`. Line par **ek hi baar** chalo, pehle gine bina, `O(1)` extra memory me. Asli nodes bana sakte ho, ya arrays par hi kaam karo; array wale tareeke me index pointer ka aur `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** `k`, `n` se bada ho sakta hai, `10^5` tak. `k = n` par jawab aage wala aadmi hai; `k = n + 1` par `none`.
