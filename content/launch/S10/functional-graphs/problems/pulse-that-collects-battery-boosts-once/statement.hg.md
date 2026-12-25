Board ke paas `n` transformer hain. Transformer `i` se ek line bahar jaati hai, transformer `to[i]` tak (ye khud `i` bhi ho sakta hai). Is line par signal bhejne me `w[i]` units energy lagti hai. Transformer `i` me ek spare battery bhi hai jisme `b[i]` units hain (0 bhi ho sakta hai).

Ek test pulse transformer `s` se `e` units energy ke saath shuru hota hai. Wo ye niyam maanta hai:

- Jab pulse kisi transformer par **pehli** baar hota hai, to wo battery le leta hai aur apni energy me `b[i]` jodta hai. Start par bhi. Ek battery sirf ek baar li ja sakti hai.
- Phir, agar energy kam se kam `w[i]` hai, to wo `w[i]` kharch karke `to[i]` par jaata hai. Warna wahin hamesha ke liye ruk jaata hai.

Har pulse ek alag test hai, aur saari batteries phir se apni jagah hoti hain.

**`q` tests me se har ek ke liye batao ki pulse kitni lines chalta hai aur kis transformer par rukta hai.**

Function `runPulses(n, to, w, b, ss, es)` likho (Python aur C me: `run_pulses`) jo har test ke liye ye do numbers usi kram me lautaye.
