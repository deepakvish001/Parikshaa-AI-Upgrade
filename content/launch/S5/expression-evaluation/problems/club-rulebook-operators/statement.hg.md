Operator levels aur direction ki di gayi table se infix lines ko postfix me badlo.

Har operator symbol ka **level** (`1` se `9`, bada zyada tight) aur **direction** hai: `L` chain ko left se right group karta hai, `R` right se left. Ek level ke operators ki direction same. Brackets aam tareeke se.

Jaise `# 2 L`, `@ 5 R`, `$ 2 L` ke saath:

- `a#b@c` matlab `a#(b@c)`;
- `a@b@c` matlab `a@(b@c)`;
- `a#b$c` matlab `(a#b)$c`, kyunki `#` aur `$` dono level 2 par hain, jo left se right group karta hai.

Postfix me operator apne do operands ke baad aata hai: `a#(b@c)` `abc@#` hai. Operands ek lowercase letter hain.

**`t` lines me se har ek ka postfix print karo**, bina spaces aur brackets ke.

`toPostfix(s, prec, right)` likho (Python me: `to_postfix(s, prec, right)`; C me: `to_postfix(s, out)`, table globals me), jahan `prec` level aur `right` batata hai ki symbol right se left group karta hai. Lines lambi aur gehri nested ho sakti hain, to recursion mat use karo.
