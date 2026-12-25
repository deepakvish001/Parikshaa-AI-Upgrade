Farhan ki typing machine me `q` macros hain, number `1` se `q`. Har macro do me se ek tarah ka hai:

- `L x`: macro ek chhota letter `x` type karta hai.
- `C i j`: macro pehle poora macro `i` aur phir poora macro `j` type karta hai. Dono ke number chhote hain. `i` aur `j` barabar ho sakte hain.

Farhan khaali page par macro `q` ek baar dabata hai. Page itna lamba ho sakta hai ki store nahi ho sakta.

**Gino ki page par word `p` kitni jagah aata hai, modulo `1000000007`.** Appearances letters share kar sakti hain.

Function `countInPage(q, kind, left, right, p)` likho (Python aur C me: `count_in_page`). Macro `v` (1 se `q`) ke liye: `kind[v]` `L` ya `C` hai; `L` me `left[v]` letter ka number hai (`a` 0 hai); `C` me `left[v]` aur `right[v]` dono macros hain.
