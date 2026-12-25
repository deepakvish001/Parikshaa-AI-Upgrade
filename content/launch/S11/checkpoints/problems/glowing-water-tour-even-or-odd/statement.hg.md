Ek aquarium me `n` pools aur `m` two-way pipes hain. Pipe `i` pools `u` aur `v` ko jodti hai aur usme code `w` wali dye hai.

Diver ka suit `0` glow se shuru hota hai. Jab bhi wo kisi pipe se guzarta hai, glow `glow XOR w` ban jaata hai. Wo ek hi pipe aur ek hi pool kitni bhi baar use kar sakta hai, aur har baar guzarne par glow phir badalta hai.

`q` tours me har ek `a b p` se di gayi hai. Diver pool `a` se shuru karta hai, pool `b` par khatam karta hai, aur pipes se guzarne ki ginti `p = 0` par **even** aur `p = 1` par **odd** honi chahiye. Bina kisi pipe wali tour allowed hai, aur `0` even hai.

**Har tour ke liye print karo ki end me sabse bada glow kya ho sakta hai, ya aisi koi tour na ho to `-1`.**

Function `bestGlows(n, pipes, tours)` likho (Python aur C me: `best_glows`) jo `q` jawab lautaye.
