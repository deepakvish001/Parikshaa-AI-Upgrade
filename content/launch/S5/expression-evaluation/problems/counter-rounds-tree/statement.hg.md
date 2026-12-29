Jab saare ready operations ek saath chalein, to formula solve karne me kitne rounds lagte hain, nikaalo.

Har operation (binary operators `+ - * / ^` me se ek, ya unary minus) ek kaam hai. Ek round me har wo kaam hota hai jiske inputs pata hain. Letters round 1 se pehle pata hain. To `a+b*c` ko 2 rounds chahiye (`b*c` round 1, phir `+`), aur `(a+b)*(c-d)` ko bhi.

- Operands ek lowercase letter hain.
- `-` **unary** hai jahan operand shuru hona chahiye: shuru me, `(` ke baad, ya operator ke baad.
- Order: pehle `^`, phir unary minus, phir `*` `/`, phir `+` `-`. To `-a^b` `-(a^b)`, `-a*b` `(-a)*b`, `a*-b` `a*(-b)` hai.
- `+ - * /` left se right group; `^` right se left: `a^b^c` `a^(b^c)` hai.

**`t` formulas me se har ek ke rounds print karo.** Akele letter ko `0`.

`countRounds(s)` likho (Python aur C me: `count_rounds`). Formulas hazaaron level gehre ho sakte hain: stacks use karo, recursion nahi.
