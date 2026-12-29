`T` (true) aur `F` (false) wali har logic line evaluate karo.

- `!` (not): operand ke **pehle** likha jaata hai, aur dohra sakta hai: `!T` `F` hai, `!F` `T` hai, `!!T` `T` hai.
- `&` (and): `T` sirf jab dono taraf `T`.
- `^` (xor): `T` jab theek ek taraf `T`.
- `|` (or): `T` jab kam se kam ek taraf `T`.
- `>` (implies): `a>b` `F` sirf jab `a` `T` aur `b` `F`.

Brackets `( )` aam tareeke se. Unke bina pehle `!`, phir `&`, phir `^`, phir `|`, aur `>` sabse aakhir. `&`, `^`, `|` left se right; `>` **right se left**: `F>F>F` `F>(F>F)` hai, jo `T` hai.

**`t` lines me se har ek ke liye `T` ya `F` print karo.**

`evaluate(s)` likho jo ek line ke liye `T` ya `F` lautaye. Brackets hazaaron level gehre ho sakte hain: stacks use karo, recursion nahi.
