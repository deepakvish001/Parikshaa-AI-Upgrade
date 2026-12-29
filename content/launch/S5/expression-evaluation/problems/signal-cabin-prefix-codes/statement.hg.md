Har postfix expression ko prefix me print karo.

**Postfix** me operator apne do operands ke baad aata hai (`ab-` `a - b` hai); **prefix** me unse pehle (`-ab`). Har operand ek lowercase letter hai, aur operators `+`, `-`, `*`, `/`, `^`. Brackets ki zaroorat nahi: `abc*+` `a + (b * c)` hai, prefix me `+a*bc`.

`t` postfix lines hain. **Har line ka wahi expression prefix me print karo.** Har operator ke apne do operands usi left-right order me rehte hain. Simplify mat karo aur operands ka order mat badlo, `+` aur `*` me bhi nahi.

`toPrefix(s)` likho (Python aur C me: `to_prefix`).
