Indore ke school me Republic Day ki rangoli ke liye rang ka powder gallery ki deewar ke saath ek line me `n` chhote dheron me rakha hai. Dher `i` ka wazan `w[i]` gram hai. Rangoli shuru hone se pehle art teacher ek hi dher chahti hain, aur sahayak Sonu unhe **rounds** me jodta hai:

- har round me wo do **padosi** dher chunta hai jinka kul wazan **sabse kam** hai, aur unhe milakar ek dher bana deta hai, line me usi jagah;
- agar kai padosi jodon ka sabse kam kul barabar hai, to wo aise jodon me **sabse baayen** wala chunta hai;
- uthana thakaane wala hai, isliye round ka **kharcha** naye dher ka wazan hai.

Jab sirf ek dher bache, wo ruk jaata hai.

**Saare rounds ka kul kharcha print karo.** Agar shuru me sirf ek dher hai, to kharcha `0` hai.

Jaise, dher `3 1 4 1 5` ke saath: joda `3 1` (kul 4) sabse halka hai, to line `4 4 1 5` ban jaati hai. Phir `4 1` (kul 5) se `4 5 5`, phir `4 5` (kul 9) se `9 5`, aur ant me `9 5` se `14`. Kul kharcha `4 + 5 + 9 + 14 = 32` hai.

Ek function `joinCost(w)` likho (Python aur C me `join_cost`). 100000 tak dher ho sakte hain, to har round me poori line scan karna bahut dheema hai. Ek dher lagbhag `10^11` gram ka ho sakta hai aur kul kharcha lagbhag `10^16` tak ja sakta hai: 64-bit integers lo (C++ aur C me `long long`, Java me `long`).
