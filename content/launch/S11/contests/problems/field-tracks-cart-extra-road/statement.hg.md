**Jhaadu gaadi ko main road par kam se kam kitni doori chalni padegi, batao.** Tracks ki lambai nahi ginti.

- `n` eent bhatte ek seedhi road ke kinare hain; bhatta `i` position `x[i]` par hai, jo `i` ke saath badhti hai.
- `m` khet ke tracks hain; har ek do bhatton ko jodta hai aur beech me road ya kisi aur bhatte ko nahi chhoota.
- Gaadi ko **har track theek ek baar chalana hai**, kisi bhi direction me.
- Wo bhatta `s` se shuru hoti hai aur `s` par hi khatam honi chahiye.
- Tracks ke beech wo road par kisi bhi bhatte se kisi bhi bhatte tak ja sakti hai; `a` se `b` ka kharch `|x[a] - x[b]|` hai.

Function `extraRoad(n, m, s, x, a, b)` likho (Python aur C me: `extra_road`), jahan track `j`, `a[j]` aur `b[j]` ko jodta hai.
