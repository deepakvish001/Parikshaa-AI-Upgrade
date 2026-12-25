Ek mine ke bottom par `n` pathar ek line me hain, aur pathar `i` ki hardness `h[i]` hai. `S` taakat wali machine ek pathar ko tabhi tod sakti hai jab pathar ki hardness zyada se zyada `S` ho. Hardness `x` ka pathar todne ke baad uski taakat `S` se badhkar `S + x` ho jaati hai.

Ek test `(l, r)` me sirf pathar `l, l+1, ..., r` hote hain. Machine ko un sabko ek ke baad ek todna hai, aur operator **koi bhi order** chun sakta hai. Har pathar ek hi baar toda jaata hai.

**`q` tests me se har ek ke liye shuru ki sabse kam taakat batao jisse test ke saare pathar tod sakein.** Shuru ki taakat ek whole number hai. Tests ek doosre par asar nahi daalte: har test me saare pathar apni jagah par hote hain.

Function `leastStart(h, tests)` likho (Python aur C me: `least_start`) jo saare jawab order me lautaye.
