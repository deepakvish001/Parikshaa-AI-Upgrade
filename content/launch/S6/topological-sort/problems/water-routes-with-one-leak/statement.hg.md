Gate `1` se gate `n` tak ke wo paani ke raaste gino jinme zyada se zyada ek leaky canal ho, `1000000007` se modulo.

- `n` gates aur `m` canals hain. Canal `u v w` paani ko gate `u` se gate `v` tak le jaata hai, sirf isi taraf.
- `w = 1` ho to canal **leaky** hai, `w = 0` ho to theek.
- Paani jis gate se nikal gaya wahan wapas nahi aata, yaani koi circle nahi.
- Route gate `1` se gate `n` tak canals ki chain hai.
- Doosre gates par koi aane wala canal na ho to wahan paani pahunchta hi nahi.

**Zyada se zyada ek leaky canal wale routes ki ginti, `1000000007` se modulo, lautao.**

Function `countRoutes(n, canals)` likho (Python aur C me: `count_routes`).
