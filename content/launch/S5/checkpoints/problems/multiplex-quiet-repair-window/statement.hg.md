Pune ke ek multiplex me kai screens hain aur ek main power line. Electrician line tabhi theek kar sakta hai jab **koi bhi screen busy na ho**.

Din minute `0` se minute `T` tak chalta hai. `n` shows hain. Jo show minute `s` par shuru aur minute `e` par khatam hota hai, wo apni screen ko `s` se `e` tak busy rakhta hai, aur phir `c` minute aur safai ke liye. Yaani screen `s` se `e + c` tak busy hai. Alag screens ke shows overlap ho sakte hain.

**Din ke andar sabse lamba lagataar samay batao jab koi screen busy nahi hai.** Ye samay theek tab shuru ho sakta hai jab busy samay khatam ho, aur theek tab khatam ho sakta hai jab agla shuru ho. Agar koi khaali samay nahi hai to jawab `0` hai.

Function `longestQuiet(T, c, shows)` likho (Python aur C me: `longest_quiet`).
