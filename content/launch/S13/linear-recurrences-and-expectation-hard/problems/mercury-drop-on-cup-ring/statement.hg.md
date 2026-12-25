Ek physics lab me `n` glass cups ek ring me rakhe hain, clockwise number `0, 1, ..., n-1`. Cup `n-1` ke baad phir cup `0` aata hai. Cup `0` ke neeche chhed hai; baaki saare cups poore hain.

Mercury ki ek boond cup `s` se shuru karti hai. Table hilti hai, aur har second boond apne cup `i` se ring ki chaar jagahon me se ek par koodti hai: 2 kadam peeche, 1 kadam peeche, 1 kadam aage ya 2 kadam aage (aage matlab clockwise). Har cup `i` apne tareeke se tedha hai: uske chaar weights `p, q, u, v` hain, aur in chaar jumps ki probability `p/T`, `q/T`, `u/T`, `v/T` hai, jahan `T = p + q + u + v`.

Boond cup `0` me **girte hi** chali jaati hai. Cup `0` ke **upar se** 2 kadam ka jump, cup `n-1` se cup `1` ya cup `1` se cup `n-1`, use nahi pakadta.

**Boond ke jaane tak ke expected seconds batao, modulo `998244353`.** Expected value lowest terms me ek fraction `A/B` hai; `A · B^(-1) mod 998244353` print karo, jahan `B^(-1)`, `B` ka inverse hai modulo `998244353`. Saare tests me ye inverse hota hai.

Function `expectedSeconds(n, s, weights)` likho (Python aur C me: `expected_seconds`) jo ye number lautaye.
