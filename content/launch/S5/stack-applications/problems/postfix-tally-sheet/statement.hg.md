**Postfix** me operator apne do operands ke baad aata hai: `8 3 -` matlab `8 - 3`, aur `2 + 3 * 4` `2 3 4 * +` likha jaata hai. Stack ke saath tokens left se right padho: number push karo; operator par `b` pop karo, phir `a`, aur `a op b` push karo. Ant me ek number bachta hai.

**`t` expressions me se har ek ki value print karo; tokens numbers ya `+`, `-`, `*` hain.**

`evaluatePostfix(tokens)` function likho (Python aur C me: `evaluate_postfix`) jo value lautaaye.

Order dhyaan se: `10 3 -` `7` hai, `-7` nahi. Input numbers chhote hain, par stack ki values `10^18` tak ja sakti hain: 64-bit integers use karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
