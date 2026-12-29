Route ke har block ke saare poles ke saanjhe supply path ki length jodo.

`n` poles hain. Pole `1` substation par hai. Har doosre pole `i` ko pole `parent[i]` se `length[i]` metre lambi line se bijli milti hai.

Route me `m` poles hain: `route[1], route[2], ..., route[m]`. Ek pole ek se zyada baar aa sakta hai. **Stretch** position `l` se `r` (`l ≤ r`) tak saath wali entries ka koi bhi block hai.

Pole ka supply path pole `1` se us tak ka raasta hai. Stretch ki **common cable** pole `1` se shuru hone wala wo sabse lamba cable hissa hai jo stretch ke har pole ke supply path par ho.

**Saare stretches ki common cable lengths ka sum, metres me, lautao.**

Function `commonCableSum(n, parent, length, route)` likho (Python aur C me: `common_cable_sum`).
