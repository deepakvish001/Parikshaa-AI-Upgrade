Ek row me powder ke `n` dher hain, aur dher `i` ka wazan `w[i]` gram hai. Jab tak ek dher na bache, unhe **rounds** me jodo:

- wo do **padosi** dher lo jinka kul wazan **sabse kam** ho, aur usi jagah par ek dher banao;
- barabari ho to **sabse left** wala aisa pair;
- round ki **cost** naye dher ka wazan hai.

**Saare rounds ki kul cost print karo** (shuru me ek hi dher ho to `0`).

Jaise dher `3 1 4 1 5` me: `3 1` (total 4) se `4 4 1 5`, phir `4 1` (total 5) se `4 5 5`, phir `4 5` (total 9) se `9 5`, aur aakhir me `14`. Kul cost `4 + 5 + 9 + 14 = 32` hai.

`joinCost(w)` function likho (Python aur C me: `join_cost`). 100000 dher ho sakte hain, isliye har round me poori row scan karna bahut slow hai. Ek dher lagbhag `10^11` gram ka ho sakta hai aur kul cost lagbhag `10^16` tak: 64-bit integers use karo (C++ aur C me `long long`, Java me `long`).
