Ek road par `n` ghar hain. Ghar `i` `x[i]` metre par hai aur usme `w[i]` log rehte hain; kai ghar ek position par ho sakte hain. Position `p` wale point ke liye **total walk** hai

`w[1] · |x[1] − p| + w[2] · |x[2] − p| + ... + w[n] · |x[n] − p|`

**Gharon ki positions me se `p` aisa chuno ki total walk sabse kam ho. `p` aur wo total print karo.** Barabari me sabse chhoti position.

`4 · 10^4` gharon me har ghar try karna bahut slow hai. Best point **weighted median** hai:

- `weightedMedian(xs, ws)` (Python aur C me: `weighted_median`): wo sabse chhoti position `p` lautaao jahan `≤ p` wale log kul ke kam se kam aadhe hon, yaani `2 · cum ≥ W` (`cum` unki ginti, `W` saare log). **Random** pivot aur three-way split wala quickselect use karo.
- `totalWalk(xs, ws, p)` (Python aur C me: `total_walk`): `p` tak ka total walk lautaao.

`W` `4 · 10^9` tak aur total `2 · 10^18` tak ja sakta hai: 64-bit integers use karo (C++ aur C me `long long`, Java me `long`, JavaScript me total ke liye `BigInt`).
