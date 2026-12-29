`n` runners ek linked list `L1, L2, …, Ln` hain, sabse tez se sabse dheeme tak. **Ise `L1, Ln, L2, Ln−1, L3, …` ke order me sajao** (sabse tez, sabse dheema, doosra tez, doosra dheema, aage isi tarah). **Har list ke liye naye order me runner numbers print karo.**

Jaise `1 2 3 4 5 6` se `1 6 2 5 3 4` banta hai, aur `5 2 7 1 6 3 4` se `5 4 2 3 7 6 1`.

Runners `1` se `n` numbered hain; `h` sabse tez hai, aur `next[i]` runner `i` se thoda dheema wala, ya `0` agar `i` sabse dheema hai.

`reorderLine(nxt, head)` function likho (Python aur C me: `reorder_line`) jo list ko **usi jagah** dobara jode. Head nahi badalta. Nayi list mat banao aur array me copy mat karo: links badlo, `O(1)` extra memory me. Asli nodes bana sakte ho, ya `nxt` hi use karo, jahan `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** List me `10^5` tak runners ho sakte hain. Har runner ke liye ek baar aakhir tak chalna bahut slow hai.
