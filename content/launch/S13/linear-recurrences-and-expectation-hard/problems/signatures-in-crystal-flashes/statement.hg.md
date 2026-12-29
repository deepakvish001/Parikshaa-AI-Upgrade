**Kam se kam `r` alag signatures dikhne tak ke random letters ki expected ginti batao, modulo `998244353`.**

Har second ek letter aata hai: pehle `c` chhote letters me se ek, probability `1/c`, pehle se independent. Letters ek badhti row banate hain.

`k` alag **signatures** hain, inhi letters ke words. Signature **dikhi** jab wo row me padosi letters ke block ki tarah aa jaaye. Ek letter kai signatures ek saath poori kar sakta hai, aur ek signature doosri ke andar ho sakti hai.

**Kam se kam `r` alag signatures** dikhte hi ruk jaata hai.

Expected value `X/Y` (lowest terms) ke liye `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse modulo `998244353` hai. Saare tests me ye hota hai.

`expectedFlashes(c, r, words)` likho (Python aur C me: `expected_flashes`) jo ye number lautaye.
