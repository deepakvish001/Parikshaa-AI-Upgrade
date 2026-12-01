Rampur gaon me nahar wali sadak par `n` ghar hain. Ghar `i` pul se `x[i]` metre door hai, aur wahan `w[i]` log rehte hain. Kai ghar ek hi jagah par ho sakte hain.

Panchayat kisi ek ghar ki jagah par ration point kholegi. Baantne wale din har insaan apne ghar se ration point tak chalta hai aur wapas ghar; hum sirf jaane ki doori ginte hain. Agar point jagah `p` par hai, to **kul paidal doori** hai

`w[1] · |x[1] − p| + w[2] · |x[2] − p| + ... + w[n] · |x[n] − p|`

**Ghar wali jagahon me se `p` aise chuno ki kul paidal doori sabse kam ho. `p` aur wo total print karo.** Agar kai jagahen ek jaisa sabse kam total dein, to unme se sabse chhoti print karo.

`4 · 10^4` tak ghar hain. Har ghar try karke har ek ki paidal doori jodna bahut dheema hai. Sabse achha point **weighted median** hai, aur quickselect use bina sort kiye dhoondh leta hai:

- `weightedMedian(xs, ws)` (Python aur C me: `weighted_median`): wo sabse chhoti jagah `p` lautao jiske liye jagah `≤ p` par rehne wale log kul logon ke kam se kam aadhe hon, yaani `2 · cum ≥ W`, jahan `cum` unki ginti hai aur `W` kul logon ki ginti. **Random** pivot jagah aur three-way split wala quickselect use karo.
- `totalWalk(xs, ws, p)` (Python aur C me: `total_walk`): `p` tak ki kul paidal doori lautao.

Size par dhyaan do: `W` `4 · 10^9` tak ja sakta hai, aur kul paidal doori `2 · 10^18` tak. 64-bit integers lo (C++ aur C me `long long`, Java me `long`, JavaScript me total ke liye `BigInt`).
