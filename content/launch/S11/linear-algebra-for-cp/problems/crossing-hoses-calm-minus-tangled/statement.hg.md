Ek carpentry workshop me `n` joiner ek line me khade hain aur unke saamne `n` bench ek line me hain. Grid `can` batata hai ki kaun kahan kaam kar sakta hai: `can[i][j]` `1` hota hai jab joiner `i` bench `j` use kar sakta hai.

Ek **plan** har joiner ko theek ek allowed bench deta hai, aur kisi bench par do joiner nahi hote. Har joiner se uske bench tak ek air hose seedha jaata hai. Joiners ki tarah benches bhi left se right numbered hain. Joiner `i < k` ke hose **cross** karte hain jab joiner `i` ke bench ka number joiner `k` ke bench ke number se bada ho.

Plan **calm** hai agar cross karne wale pairs ki ginti even hai, aur **tangled** hai agar odd hai.

**Calm plans ki ginti minus tangled plans ki ginti, modulo 998244353, nikaalo.** Result hamesha `0` se `998244352` tak ki value hai.

Function `hoseBalance(n, can)` likho (Python aur C me: `hose_balance`).
