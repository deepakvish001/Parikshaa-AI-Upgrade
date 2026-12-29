**Best** aur **second-best** safecracker dhundo. Sabki skill alag hai, aur contest me zyada skill wala hamesha jeetta hai.

`n` crackers **kabhi nahi haare**, number `1` se `n`. Purane record ke mutabik cracker `i` `c[i]` logon ko hara chuka hai. Wo `c[1] + ... + c[n]` haare hue kisi aur se kabhi nahi mile. Unke number `n + 1` se shuru hote hain: pehle cracker 1 ke haraye hue, phir cracker 2 ke, aur aise aage.

`ask(x, y)` do alag crackers ke beech naya contest karwata hai aur winner ka number deta hai. Judge poochhte waqt skills tay kar sakta hai, bas koi result pehle wale ke khilaaf na ho.

**Best aur second best lautao, aur results se ye saabit hona chahiye.** Maano `D` sabse chhota integer hai jiske liye `2^D ≥ 2^c[1] + ... + 2^c[n]`. `ask` zyada se zyada `n - 1 + D - 1` baar; ek bhi zyada call par program `Too many questions` likh kar band ho jaata hai.

Function `topTwo(n, c)` likho (Python aur C me: `top_two`). `c` 1 se indexed hai. Kul milakar kam se kam 2 crackers hain.
