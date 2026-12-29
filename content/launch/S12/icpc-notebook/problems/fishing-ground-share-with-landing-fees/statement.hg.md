**Rectangle ka wo total area batao jahan se boats hamare kisi harbour par jaati hain.**

- Samundar `(0, 0)` se `(W, H)` tak ka rectangle hai.
- Alag-alag points par `n` harbours hain. Harbour `i`, `(x[i], y[i])` par hai, landing fee `f[i]` leta hai, aur agar hamara hai to `own[i] = 1`, warna `0`.
- Point `p` par boat kisi harbour tak seedhi doori ka **square** fuel me deti hai, plus us harbour ki fee.
- Wo hamesha sabse chhote total wale harbour par jaati hai.

Function `coopArea(W, H, harbours)` likho (Python aur C me: `coop_area`) jo area lautaye.
