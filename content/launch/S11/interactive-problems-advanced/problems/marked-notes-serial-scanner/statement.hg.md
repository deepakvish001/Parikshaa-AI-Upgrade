Vault me serial number `1` se `n` tak ke note hain. Ek informant batata hai ki unme theek `k` note **marked** hain. Detective ka scanner ek saath poori range check kar sakta hai: `ask(l, r)` true deta hai agar `l` se `r` tak kam se kam ek note marked ho. Kitne ya kaun se, ye nahi batata.

**Saare `k` marked notes ke serial number badhte order me lautao.**

Maano `L` sabse bada integer hai jiske liye `k * 2^L ≤ n`. Tum `ask` ko zyada se zyada `k * (L + 3)` baar bula sakte ho; ek bhi zyada call par program `Too many questions` likh kar band ho jaata hai. Ye limit marked notes ki har jagah ke liye kaafi hai.

Function `findMarked(n, k)` likho (Python aur C me: `find_marked`).
