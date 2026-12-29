**Boond ke cup `0` me girne tak ke expected seconds batao, modulo `998244353`.** `n` cups ek ring me hain, clockwise number `0, 1, ..., n-1`, aur cup `n-1` ke baad cup `0` aata hai.

Boond cup `s` se shuru karti hai. Har second wo cup `i` se 2 kadam peeche, 1 kadam peeche, 1 kadam aage ya 2 kadam aage koodti hai (aage yaani clockwise). Cup `i` ke weights `p, q, u, v` hain, aur in jumps ki probability `p/T`, `q/T`, `u/T`, `v/T` hai, jahan `T = p + q + u + v`.

Boond cup `0` me **girte hi** khatam. Cup `0` ke **upar se** 2 kadam ka jump (cup `n-1` se cup `1` ya ulta) use nahi pakadta.

Expected value `A/B` (lowest terms) ke liye `A · B^(-1) mod 998244353` print karo, jahan `B^(-1)`, `B` ka inverse modulo `998244353` hai. Saare tests me ye hota hai.

`expectedSeconds(n, s, weights)` likho (Python aur C me: `expected_seconds`) jo ye number lautaye.
