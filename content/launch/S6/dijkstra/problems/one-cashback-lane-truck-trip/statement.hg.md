Ek truck city `1` se city `n` jaata hai. `m` **one-way** highways hain, har ek par toll hai. Sarkar `q` **cashback lanes** bhi batati hai. Cashback lane `a` se `b` tak one-way hai, aur ye **truck ko `c` rupaye deti hai**.

Truck **zyada se zyada ek** cashback lane use kar sakta hai, aur wo bhi sirf ek baar. Wo koi bhi na le, ye bhi chalega. Wo kisi bhi city se, `n` se bhi, ek se zyada baar guzar sakta hai, aur trip city `n` par khatam hoti hai.

**Trip ka sabse kam net kharcha nikaalo**: diya gaya toll minus mila cashback. Ye negative bhi ho sakta hai. Agar trip ho hi nahi sakti, to jawab `IMPOSSIBLE` hai.

Function `cashbackTrip(n, highways, lanes)` likho (Python aur C me: `cashback_trip`), jahan highway `(u, v, toll)` hai aur lane `(a, b, c)`. Ye kharcha lautata hai, aur trip na ho sake to kuch nahi (`None`, `null`, khali value, ya C me `0`).
