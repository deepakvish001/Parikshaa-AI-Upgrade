Ek bijli board ke paas `n` poles hain. Pole `1` substation par hai. Baaki har pole `i` ko pole `parent[i]` se ek line ke through bijli milti hai jo `length[i]` metre lambi hai.

Ek meter reader ka route `m` poles ka hai: `route[1], route[2], ..., route[m]`. Ek pole ek se zyada baar aa sakta hai.

**Stretch** matlab route ki lagataar entries ka koi bhi block, position `l` se position `r` tak (`l ≤ r`). Stretch ki **common cable** wo sabse lambi cable hai, substation se shuru hokar, jo stretch ke har pole ke supply path par padti hai. Kisi pole ka supply path pole `1` se us pole tak ka raasta hai.

**Saare stretches ki common cable lengths ka sum, metre me, nikaalo.**

Function `commonCableSum(n, parent, length, route)` likho (Python aur C me: `common_cable_sum`) jo ye sum lautaye.
