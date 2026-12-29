Har test ke liye nikaalo ki limited energy wali pulse kitni door jaati hai.

- `n` transformers. Transformer `i` ki ek line `to[i]` tak hai (khud tak bhi); use chalne me `w[i]` units lagte hain. Uske paas `b[i]` units ki battery hai (0 bhi).
- Pulse `s` se `e` units ke saath shuru hoti hai.
- Transformer par **pehli** baar (start par bhi) wo `b[i]` jodti hai. Battery ek hi baar milti hai.
- Phir energy kam se kam `w[i]` ho to `w[i]` kharch karke `to[i]` par jaati hai. Warna wahin ruk jaati hai.
- Har test alag hai, saari batteries wapas.

**`q` tests me se har ek ke liye batao pulse kitni lines chalti hai aur kis transformer par rukti hai.**

Function `runPulses(n, to, w, b, ss, es)` likho (Python aur C me: `run_pulses`) jo har test ke liye ye do numbers kram me lautaye.
