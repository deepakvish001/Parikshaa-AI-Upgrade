Ek payment desk par `n` payments ek ke baad ek aate hain. `i`-wa payment `amount[i]` rupaye ka hai. Bank do payments ko saath settle karta hai jab ye dono baatein sach hon:

- unki positions ka antar **zyada se zyada `w`** ho (wo paas-paas aaye);
- unki amounts ka jod **`d` se divide** ho.

**Positions ke aise pairs `i < j` gino jo saath settle ho sakte hain.** Ek payment kai pairs me ho sakta hai, aur alag positions par barabar amounts alag payments hain.

Function `countPairs(n, w, d, amount)` likho (Python aur C me: `count_pairs`) jo ye ginti lautaye.
