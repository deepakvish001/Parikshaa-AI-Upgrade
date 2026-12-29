Highway par `n` hoardings hain. Hoarding `i` position `x[i]` metre par hai (badhte order me diye hain) aur uska brightness score `h[i]` hai, jo **negative** bhi ho sakta hai.

**Do** hoardings `i < j` chuno jinke liye `x[j] − x[i] ≤ k` ho (theek `k` ka gap chalta hai). Jode ki rating hai

`h[i] + h[j] + (x[j] − x[i])`

**Saare allowed jodon me sabse badi rating print karo.** Koi do hoardings `k` metre ke andar na hon to `NO PAIR` print karo.

Jaise `k = 5`, positions `1 3 4 8 10 15` aur scores `4 −2 6 1 3 −1` me best joda 1 aur 4 par hai: `4 + 6 + 3 = 13`.

`bestPair(x, h, k)` function likho (Python aur C me: `best_pair`). 35000 hoardings ho sakte hain aur `k` poore highway ko cover kar sakta hai, isliye har ek ke liye saare pichhle hoardings check karna bahut slow hai. Rating lagbhag `3 · 10^9` ho sakti hai, isliye 64-bit integers use karo (C++ aur C me `long long`, Java me `long`).
