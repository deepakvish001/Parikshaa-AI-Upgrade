Constant pace se chalne wale riders `g` seconds ke gap se start karte hain: overtakes gino.

Riders list order me start karte hain: rider 1 second 0 par, rider 2 second `g` par, rider 3 second `2g` par, aur aise hi. Rider `k` second `(k − 1) · g` par start karta hai aur `D` km me har km ke `p_k` seconds leta hai. To wo `(k − 1) · g + D · p_k` par finish karta hai.

**Overtake** matlab baad me start karne wala pehle start karne wale se aage nikle. **Same second** par finish karne walon me overtake nahi.

**Kul overtakes print karo.**

Jaise `D = 10`, `g = 60`, paces `200 180 195 170`: finish 2000, 1860, 2070, 1880. Rider 2 rider 1 ko, aur rider 4 riders 1 aur 3 ko paar karta hai: 3 overtakes. Rider 3, 2070 seconds wala, peeche chhoot jaata hai. Rider 4 rider 2 se tez hai par 120 seconds baad start karke sirf 100 kamata hai.

`10^5` tak riders par jawab lagbhag `5 · 10^9` ho sakta hai: 64-bit number use karo (C++ aur C me `long long`, Java me `long`). Har pair check karna bahut dheema hai. Recursive `sortCount(f, lo, hi)` likho (Python aur C me: `sort_count`) jo riders `lo` se `hi − 1` (0 se) ke finish times `f` le, unke beech ke overtakes lautaye, aur wo times sorted chhode.
