Har postfix line ko kam se kam brackets ke saath infix me likho.

Infix in niyamon se padha jaata hai:

- pehle `^`, phir `*` aur `/`, phir `+` aur `-`.
- `+`, `-`, `*` aur `/` **left se right** group: `a-b-c` matlab `(a-b)-c`, `a/b*c` matlab `(a/b)*c`.
- `^` **right se left**: `a^b^c` matlab `a^(b^c)`.
- Bracket ke andar ki cheez ek operand hai.

`t` lines hain. Operands ek lowercase letter, operators `+ - * / ^`, aur `ab-` matlab `a - b`.

**Har line ke liye sabse kam brackets wala infix print karo jo bilkul wahi expression padha jaaye**: har operator ke wahi do operands, usi order me. Algebra nahi ginta: `abc++` ko `a+(b+c)` hi rehna hai, kyunki `a+b+c` `(a+b)+c` padha jaata hai. Spaces mat likho.

`fewestBrackets(s)` likho (Python aur C me: `fewest_brackets`). Lines bahut lambi aur gehri nested ho sakti hain, to recursion mat use karo.
