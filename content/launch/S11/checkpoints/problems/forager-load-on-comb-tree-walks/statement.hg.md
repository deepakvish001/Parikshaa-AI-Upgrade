`n` chambers ke tree me batao ki path chalne ke baad bee ke paas kitna load hai, jabki chamber values badalti rehti hain.

- Chambers `n − 1` raaston se jude hain, aur kisi bhi do ke beech theek ek seedha raasta hai.
- Bee `0` se `c` unit tak utha sakti hai. Har chamber ka number `a[v]` hai. `v` me load `x` ke saath aane par load `x + a[v]` ho jaata hai, par kabhi `c` se upar (baaki gir jaata hai) ya `0` se neeche nahi.

`q` operations order me hain:

- `1 v d`: chamber `v` ka number `d` ho jaata hai.
- `2 u v x`: bee `u` ke theek bahar load `x` se shuru karke `v` tak chalti hai, path ke har chamber me ek baar, pehle `u` aur aakhir me `v`. **Chamber `v` ke baad uska load kya hai?**

Chalne se kuch nahi badalta.

Function `foragerLoads(n, c, a, edges, ops)` likho (Python aur C me: `forager_loads`). **Type 2 ke saare jawab order me return karo.**
