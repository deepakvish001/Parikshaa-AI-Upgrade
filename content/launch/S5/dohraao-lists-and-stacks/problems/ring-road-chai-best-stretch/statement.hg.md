Raju Delhi ki Inner Ring Road par ek thele se chai bechta hai. Ring par `n` stops hain, clockwise disha me `1` se `n` tak numbered; stop `n` ke baad phir stop `1` aata hai.

Apni purani diary se Raju jaanta hai ki har stop par ek shaam use kya deti hai: stop `i` par wo us stop ki parking fee dene ke baad `a_i` rupaye kamata hai. Kuch bheed wale chauraahon par fee bikri se zyada hai, to `a_i` **negative** ho sakta hai.

Aaj raat wo stops ka ek **hissa** karta hai:

- wo kisi bhi stop se shuru karta hai aur **clockwise** chalta hai, ek stop ke baad agla, bina koi chhode;
- wo **kam se kam 1** aur **zyada se zyada `k`** stops par kaam karta hai;
- ek shaam me wo ek hi stop par do baar kaam nahi karta (isiliye `k ≤ n`).

Hissa stop `n` se stop `1` par ja sakta hai. **Ek hisse me wo sabse bada total print karo jo wo kama sakta hai.** Agar har stop par nuksaan ho, to bhi wo ek stop par kaam karta hai, to jawab negative hai.

Ek function `bestStretch(a, k)` likho (Python aur C me: `best_stretch`) jo ye total lautaye.

`10^5` tak stops ho sakte hain, aur total `10^{10}` tak ja sakta hai: 64-bit integers lo (C++ aur C me `long long`, Java me `long`). Har shuruaat ke saath har lambai try karna lagbhag `n · k` steps hai, jo dono bade hon to bahut dheema hai.
