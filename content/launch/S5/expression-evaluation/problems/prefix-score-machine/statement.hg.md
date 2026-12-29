**Prefix** me likhe har expression ki value print karo, jahan har operator apne do operands se **pehle** aata hai.

To `- 9 4` matlab `9 - 4`, aur `* + 2 3 4` matlab `(2 + 3) * 4`. Operator ke baad pehla poora expression uska **left** operand hai, agla **right**.

`t` lines hain, har ek ek expression, tokens ek-ek space se alag. Token `0` se `1000000` tak ka poora number ya `+`, `-`, `*` hai.

**Har line ki value print karo.**

`evaluatePrefix(tokens)` likho (Python aur C me: `evaluate_prefix`).

Order matter karta hai: `- 9 4` `5` hai, `-5` nahi. Beech ki values `10^18` ya `-10^18` tak ho sakti hain: 64-bit integers use karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
