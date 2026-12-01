Sabse andar wali line kitni baar chalti hai? Har bahar ke round me andar wale loop ke rounds gino, phir unhe jod do.

**Poora grid.** Bahar wala loop n baar chalta hai, aur har baar andar wala loop m baar. Kul: n × m. n = m ho to ye n × n hai. n = 1000 ke liye ye 1000000 rounds hain.

**Triangle, i < j.** Round i me andar wala loop n − i baar chalta hai. n = 5 ke liye ye 4 + 3 + 2 + 1 + 0 = 10 hai. Aam taur par jod `n * (n - 1) / 2` hai, n × n ka lagbhag aadha. Ise jaldi samajhne ka tareeka: n players me se har ek baaki n − 1 players se milta hai, jisse n × (n − 1) mulaqaatein banti hain, par har match do baar gina gaya, har taraf se ek baar.

**Triangle, i <= j.** Pichhli ginti me n pairs (i, i) jodo: `n * (n + 1) / 2`. n = 5 ke liye ye 15 hai.

Udaharan 3 formulas ki jagah counters se teeno ginta hai. n = 5 ke liye ye `25 15 10` chhaapta hai, jo match karta hai. Formula par shak ho to chhote n ke liye counter se gino aur milao.

Kyun parwaah karein? Ek simple loop round bahut kam waqt leta hai, par judge ek second me lagbhag 10^8 simple steps hi allow karta hai. n = 1000 ke liye saare pairs par nested loop theek hai. n = 100000 ke liye ise lagbhag 5 × 10^9 rounds chahiye: TLE. Jab do nested loops dikhein, unke size guna karo aur jaancho ki result kaafi chhota hai. Andar wale loop ke counter, `count`, ko bhi `long long` (C++) ya `long` (Java) chahiye ho sakta hai, kyunki n × n ek `int` ki had se bada ho sakta hai.
