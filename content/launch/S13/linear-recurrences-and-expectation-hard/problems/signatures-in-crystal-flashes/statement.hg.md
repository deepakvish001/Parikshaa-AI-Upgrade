Ek crystal har second ek baar flash karta hai. Har flash `c` colours me se ek ka hota hai, har ek ki probability `1/c`, pehle jo bhi aaya ho. Colours pehle `c` chhote letters se likhe jaate hain, to flashes letters ki ek badhti hui row banate hain.

Ek chemist ke paas `k` alag alag **signatures** hain. Signature inhi letters ka ek word hai. Wo tab **dikha** maana jaata hai jab wo row me kahin padosi letters ke block ke roop me aa jaaye. Ek flash kai signatures ek saath poore kar sakta hai, aur ek signature doosre ke andar bhi ho sakta hai.

Jaise hi **kam se kam `r` alag signatures** dikh jaate hain, wo crystal band kar deti hai.

**Tab tak flashes ki expected ginti batao, modulo `998244353`.** Expected value lowest terms me ek fraction `X/Y` hai; `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse hai modulo `998244353`. Saare tests me ye inverse hota hai.

Function `expectedFlashes(c, r, words)` likho (Python aur C me: `expected_flashes`) jo ye number lautaye.
