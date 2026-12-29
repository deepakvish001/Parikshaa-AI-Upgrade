**City `1` se city `n` tak truck trip ka sabse kam net kharcha nikaalo**: diya toll minus mila cashback. Ye negative bhi ho sakta hai. Trip ho hi nahi sakti to jawab `IMPOSSIBLE` hai.

- `m` **one-way** highways hain, har ek par toll.
- `q` **cashback lanes** hain. Cashback lane `a` se `b` tak one-way hai aur **truck ko `c` rupaye deti hai**.
- Truck **zyada se zyada ek** cashback lane le sakta hai, wo bhi ek baar. Koi na le, ye bhi chalega.
- Wo kisi bhi city se, `n` se bhi, ek se zyada baar guzar sakta hai. Trip city `n` par khatm hoti hai.

`cashbackTrip(n, highways, lanes)` likho (Python aur C me: `cashback_trip`), jahan highway `(u, v, toll)` hai aur lane `(a, b, c)`. Ye kharcha lautata hai, aur trip na ho sake to kuch nahi (`None`, `null`, khali value, ya C me `0`).
