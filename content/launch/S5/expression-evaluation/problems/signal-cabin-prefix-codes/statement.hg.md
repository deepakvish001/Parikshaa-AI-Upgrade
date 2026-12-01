Itarsi junction ke signal cabin me do machines hain. Naya computer har route rule **postfix** me likhta hai: operator apne do operands ke **baad** aata hai, to `ab-` ka matlab `a - b` hai. Purana relay panel, jo abhi bhi signals set karta hai, sirf **prefix** leta hai: operator apne do operands se **pehle** aata hai, to wahi rule `-ab` type karna padta hai.

Har operand ek lowercase letter hai (ek track circuit). Operators hain `+`, `-`, `*`, `/` aur `^`. Dono forms ko brackets nahi chahiye: `abc*+` ka matlab `a + (b * c)` hai, aur prefix me ye `+a*bc` hai.

Tumhe `t` postfix lines milti hain. **Har line ke liye wahi expression prefix me print karo.** Expression bilkul wahi rehna chahiye: har operator apne hi do operands rakhta hai, usi left-right order me. Kuch bhi simplify mat karo aur operands ka order mat badlo, `+` aur `*` ke liye bhi nahi.

Ek function `toPrefix(s)` likho (Python aur C me: `to_prefix`) jo ek line ka prefix form lautaye.
