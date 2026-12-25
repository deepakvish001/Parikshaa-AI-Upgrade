Ek bade chhatte me `n` chambers `n − 1` raaston se jude hain, to kisi bhi do chambers ke beech theek ek seedha raasta hai. Ek forager bee `0` se `c` unit tak nectar utha sakti hai.

Har chamber ka ek number `a[v]` hai. Jab bee load `x` ke saath chamber `v` me aati hai, to load `x + a[v]` ho jaata hai. Par load kabhi `c` se upar (baaki gir jaata hai) ya `0` se neeche (dene ko kuch nahi bachta) nahi jaata.

Tumhe `q` operations order me milte hain:

- `1 v d`: chamber `v` ka number badal kar `d` ho jaata hai.
- `2 u v x`: bee chamber `u` ke theek bahar load `x` ke saath shuru karti hai aur `u` se `v` tak ke raaste par chalti hai. Wo raaste ke har chamber me ek baar jaati hai, pehle `u` aur aakhir me `v`. **Chamber `v` ke baad uske paas kitna load hai?**

Chalne se chhatte me kuch nahi badalta.

Function `foragerLoads(n, c, a, edges, ops)` likho (Python aur C me: `forager_loads`) jo type 2 ke saare operations ke jawab order me lautaye.
