Gino ki macro `q` se bane page me word `p` kitni baar aata hai.

`q` macros hain, `1` se `q` numbered, do tarah ke:

- `L x`: macro ek small letter `x` type karta hai.
- `C i j`: macro pehle macro `i` ka poora aur phir macro `j` ka poora type karta hai. Dono ke numbers chhote hain. `i` aur `j` barabar ho sakte hain.

Macro `q` khaali page par ek baar chalta hai. Page itna lamba ho sakta hai ki store na ho sake. Appearances letters share kar sakti hain.

**Ginti modulo `1000000007` lautao.**

Function `countInPage(q, kind, left, right, p)` likho (Python aur C me: `count_in_page`). Macro `v` (1 se `q`) ke liye: `kind[v]` `L` ya `C` hai; `L` ke liye `left[v]` letter ka number hai (`a` 0 hai); `C` ke liye `left[v]` aur `right[v]` do macros hain.
