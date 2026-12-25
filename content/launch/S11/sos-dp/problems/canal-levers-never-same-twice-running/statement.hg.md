Ek canal me `m` gates hain, `0` se `m - 1` tak. Shuru me saare gates **band** hain. Pump house me `n` levers hain. Lever `i` ek number `a[i]` hai: use kheenchne par har wo gate `j` **palat** jaata hai (khula to band, band to khula) jiska bit `j`, `a[i]` me `1` hai.

Chowkidaar **theek `k` baar** lever kheenchta hai. Wo **ek hi lever lagataar do baar** kabhi nahi kheenchta, kyunki wo atak jaata hai. Barabar number wale do levers bhi alag levers hain. Koi lever koi bhi gate na palte, aisa ho sakta hai.

**Har poochhe gaye target `t` ke liye ginti batao: `k` pulls ki kitni alag sequences ke baad khule gates theek `t` ke bits hote hain.** Har ginti **modulo 998244353** me do.

Function `leverWays(m, k, a, t)` likho (Python aur C me: `lever_ways`) jo targets ke kram me ginti lautaye.
