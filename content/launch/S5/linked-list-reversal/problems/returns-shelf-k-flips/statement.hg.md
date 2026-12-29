`n` kitaabon ki returns shelf ek linked list hai. Aage se ise `k` kitaabon ke groups me kaato. **Har poora group ulta hota hai**; aakhri group me **`k` se kam kitaabein hon to use waisa hi chhod do**. Groups apni jagah rehte hain. **Har shelf ke liye naye order me book numbers print karo.**

Jaise `4 7 1 3 6 2 5`, `k = 3` ke saath, `1 7 4 2 6 3 5` banta hai.

Books `1` se `n` numbered hain; `h` pehli hai, aur `next[i]` book `i` ke theek baad wali, ya `0` agar `i` aakhri hai.

`reverseInGroups(nxt, head, k)` function likho (Python aur C me: `reverse_in_groups`) jo links badle aur nayi pehli book lautaaye. Nayi list mat banao. Asli nodes bana sakte ho, ya `nxt` hi use karo, jahan `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Group palatne se pehle pakka karo ki usme `k` kitaabein hain.
