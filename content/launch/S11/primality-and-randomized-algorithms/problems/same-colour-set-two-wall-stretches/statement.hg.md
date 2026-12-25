Ek mosaic border `n` tiles ki line hai. Tile `i` ka colour `colour[i]` hai. Ek tile layer border ke do hisse compare karta hai: tiles `l1` se `r1` aur tiles `l2` se `r2`. Unki lengths alag ho sakti hain, aur wo overlap kar sakte hain.

Wo dono hisson ko **alike** kehta hai agar **ek me aane wala har colour doosre me bhi aata hai**. Colour kitni baar aata hai, isse farak nahi padta.

**Har sawaal ke liye, agar dono hisse alike hain to alag colours ki ginti print karo, warna `-1`.**

Function `compareStretches(colour, queries)` likho (Python aur C me: `compare_stretches`).
