Bag me `n` balls hain: `r` **nayi**, baaki purani. Tum `k` baar ball nikalte ho, har baar bag ki har ball **barabar** chance wali.

- **Purani** ball **wapas daali** jaati hai.
- **Nayi** ball **wapas nahi daali** jaati, to bag chhota hota hai.

**`k` draws me theek `s` nayi balls nikalne ka chance kya hai?**

Chance fraction `a/b` hai. Ise modulo `998244353` print karo: yaani `a × inverse(b)`, jahan `inverse(b)` ko `b` se multiply karne par modulo `998244353` me `1` aata hai. Ye prime yahan ke har `b` se bada hai, aur `inverse(b)`, `b` ki power `998244351` ke barabar hai.

Function `newBallChance(n, r, k, s)` likho (Python aur C me: `new_ball_chance`).
