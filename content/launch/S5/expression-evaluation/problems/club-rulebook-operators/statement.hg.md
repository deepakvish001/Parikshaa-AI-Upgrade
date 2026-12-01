Kendriya Vidyalaya, Bhopal ka maths club **Rulebook** naam ka ek game khelta hai. Har hafte club captain Ishaan naye operators banata hai aur ek rulebook likhta hai: har operator symbol ke liye uska **level** (`1` se `9` tak ka number, bada level zyada kas kar baandhta hai) aur uski **direction**: `L` agar us level ki chain left se right group hoti hai, `R` agar right se left. Ek hi level ke do operators ki direction hamesha ek hoti hai.

Jaise, `# 2 L`, `@ 5 R` aur `$ 2 L` ke saath:

- `a#b@c` ka matlab `a#(b@c)` hai, kyunki `@` ka level ooncha hai;
- `a@b@c` ka matlab `a@(b@c)` hai, kyunki level 5 right se left group hota hai;
- `a#b$c` ka matlab `(a#b)$c` hai, kyunki `#` aur `$` level 2 share karte hain, jo left se right group hota hai.

Brackets hamesha ki tarah kaam karte hain: bracket ke andar jo hai wo ek operand hai.

Club ka purana scoring robot sirf **postfix** padhta hai, jahan har operator apne do operands ke theek baad aata hai: `a#(b@c)` hai `abc@#`. Tumhe rulebook aur `t` infix lines milti hain. Har operand ek lowercase letter hai. **Har line ko postfix me print karo**, bina spaces aur bina brackets ke.

Ek function `toPostfix(s, prec, right)` likho (Python me: `to_postfix(s, prec, right)`; C me: `to_postfix(s, out)`, table global arrays me rakh kar) jo ek line ka postfix form lautaye, jahan `prec` har symbol ka level deta hai aur `right` batata hai ki wo right se left group hota hai ya nahi. Lines lambi aur bahut gehri nested ho sakti hain, isliye recursion mat use karo.
