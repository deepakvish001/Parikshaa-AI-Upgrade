Tum position `0` se shuru karte ho; patthar position `1` se `n` par hain, aur door wala kinara position `n + 1` par hai. **Door wale kinare tak pahunchne ka sabse kam total santulan time batao, ya `-1` agar pahunch nahi sakte.**

- Position `p` se `p + 1`, `p + 2` ya `p + 3` par kood sakte ho.
- **Lagataar do jumps ki lambai kabhi ek jaisi nahi** honi chahiye. Pehla jump kisi bhi lambai ka ho sakta hai.
- Patthar `i` par pair rakhne me `t[i]` second lagte hain. `t[i] = -1` wala patthar paani me dooba hai, us par pair nahi rakh sakte.
- Kinaron par time nahi lagta. Jump door wale kinare se aage nahi ja sakta.

Function `cheapestCrossing(n, t)` likho (Python aur C me: `cheapest_crossing`) jo ye value lautaye.
