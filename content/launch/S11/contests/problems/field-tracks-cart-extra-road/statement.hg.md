Ek seedhi main road ke kinare `n` eent bhatte hain. Bhatta `i` position `x[i]` par hai, aur `i` ke saath position badhti hai. `m` khet ke raaste (tracks) bhi hain. Har track do bhatton ko jodta hai aur beech me road ya kisi aur bhatte ko nahi chhoota.

Tracks par raakh girti hai, isliye jhaadu gaadi ko **har track theek ek baar chalana hai**, kisi bhi direction me. Gaadi bhatta `s` se shuru hoti hai aur `s` par hi khatam honi chahiye. Tracks ke beech wo main road par kisi bhi bhatte se kisi bhi bhatte tak ja sakti hai. Road par bhatta `a` se `b` jaane ka kharch `|x[a] - x[b]|` hai.

**Gaadi ko main road par kam se kam kitni doori chalni padegi, batao.** Tracks ki lambai nahi ginti.

Function `extraRoad(n, m, s, x, a, b)` likho (Python aur C me: `extra_road`), jahan track `j`, `a[j]` aur `b[j]` ko jodta hai.
