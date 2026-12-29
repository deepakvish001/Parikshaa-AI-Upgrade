Ek dish `p` directions me point kar sakta hai, number `0` se `p - 1`, jahan `p` prime hai. Second `0` par wo direction `x0` me hai. Agar kisi second wo direction `x` me hai, to ek second baad `(a * x + b) mod p` me hota hai.

`k` alag-alag **watched directions** hain. Jis bhi second dish inme se kisi me point karta hai, ek alert bajta hai.

**Pehle `T` seconds ke alerts gino, yaani seconds `0, 1, ..., T - 1` ke.** Ek watched direction utni baar gini jaati hai jitne seconds dish us par hota hai.

Function `countAlerts(p, a, b, x0, T, watched)` likho (Python aur C me: `count_alerts`) jo ye ginti lautaye.
