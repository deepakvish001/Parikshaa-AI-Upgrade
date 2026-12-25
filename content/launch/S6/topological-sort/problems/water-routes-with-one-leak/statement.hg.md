Gaon ke canal system me `n` gates aur `m` canals hain. Canal `u v w` paani ko gate `u` se gate `v` tak le jaata hai, sirf isi taraf. Agar `w = 1` hai to canal **leaky** hai, aur `w = 0` ho to theek hai. Paani jis gate se nikal gaya wahan wapas nahi aata, yaani koi circle nahi hai.

Paani gate `1` se shuru hota hai aur gate `n` tak pahunchna chahiye. Route gate `1` se gate `n` tak canals ki chain hai. Officer wahi route maanta hai jisme **zyada se zyada ek** leaky canal ho. Doosre gates par koi aane wala canal na ho to wahan paani kabhi pahunchta hi nahi.

**Maane gaye routes gino, `1000000007` se modulo.**

Function `countRoutes(n, canals)` likho (Python aur C me: `count_routes`).
