Ring par lagaatar zyada se zyada `k` stops se sabse zyada total kamai nikaalo.

Ring me `n` stops clockwise `1` se `n` tak numbered hain; `n` ke baad `1`. Stop `i` `a_i` rupaye deta hai, jo **negative** ho sakta hai.

- Kisi bhi stop se shuru karo aur bina chhode **clockwise** chalo.
- **Kam se kam 1** aur **zyada se zyada `k`** stops par kaam karo.
- Koi stop do baar nahi (isliye `k ≤ n`).

Stretch stop `n` se stop `1` par ja sakta hai. **Ek stretch ka sabse bada total print karo.** Har stop loss de tab bhi ek stop karna hai, to jawab negative hoga.

`bestStretch(a, k)` likho (Python aur C me: `best_stretch`). `10^5` stops ho sakte hain aur total `10^{10}` tak: 64-bit integers use karo (C++ aur C me `long long`, Java me `long`). Har start aur length try karna lagbhag `n · k` steps hai, bahut dheema.
