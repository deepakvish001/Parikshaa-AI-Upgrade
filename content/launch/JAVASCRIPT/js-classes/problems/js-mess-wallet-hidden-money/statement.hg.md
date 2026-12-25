School mess mein students wallet object se paise dete hain. Kuch ko object par property likhna aata hai, isliye **paise unki pahunch se bahar hone chahiye**.

**Class `MessWallet` likho.** Naye wallet mein paise nahi hote.

- `add(x)`: agar `x` positive hai to jodta hai aur `true` return karta hai; warna `false`.
- `pay(x)`: agar `x` positive hai aur wallet mein kam se kam `x` hai to nikalta hai aur `true` return karta hai; warna `false`.
- `give(other, x)`: `x` is wallet se `other` wallet mein bhejta hai, `pay` wale rule se. `true` ya `false` return karta hai.
- `left()`: wallet ke paise return karta hai.

Object bahar se **koi property na dikhaye**: `Object.keys(wallet)` khaali hona chahiye. Class ke aas paas ka program likha hua hai. `scribble` command `wallet.money`, `wallet._money`, `wallet.balance`, `wallet._balance` aur `wallet["#money"]` mein ek number likhta hai. Paise nahi badalne chahiye.
