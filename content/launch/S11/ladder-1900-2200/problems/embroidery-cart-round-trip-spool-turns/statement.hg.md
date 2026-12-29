`n` stalls aur `m` **one-way** galiyon ka ek directed graph hai, aur cart par ek spool hai jis par `k` nishan hain, `0` se `k-1` tak. **Risky stalls gino.**

- Gali `i` se stall `u[i]` se stall `v[i]` jaane par spool `t[i]` nishan aage ghoom jaata hai (nishan `k-1` ke baad nishan `0` aata hai).
- Stall `s` ka **chakkar** `s` se shuru hota hai, kam se kam ek gali chalta hai aur `s` par khatam hota hai. Usme stalls aur galiyan kai baar aa sakti hain.
- Stall `s` **risky** hai agar `s` ka koi chakkar spool ko shuru wale nishan se alag nishan par chhod de.

Function `countStalls(n, k, u, v, t)` likho (Python aur C me: `count_stalls`) jo ye ginti lautaye.
