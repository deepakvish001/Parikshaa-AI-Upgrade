Dial ghumane ka time gin kar signal ko tower `1` se tower `n` tak sabse jaldi pahunchao.

- Har two-way link ka **travel time** `t` aur **channel** `c` hai.
- Ek gol dial par channels `1, 2, …, D` hain. Link use karne ke liye dial par uska channel hona chahiye.
- Ek step **upar** (`x` se `x+1`, aur `D` se `1`) `a` second leta hai. Ek step **neeche** (`x` se `x−1`, aur `1` se `D`) `b` second.
- Dial sirf tower par ghooma sakte ho, jitne steps chaho.
- Signal tower `1` se shuru hota hai, dial `s` par.

**Travel aur ghumane ka sabse kam total time batao.** Tower ya link se ek se zyada baar guzar sakte ho, aur pahunchne par dial kuch bhi ho sakta hai.

Function `fastestSignal(n, D, a, b, s, links)` likho (Python aur C me: `fastest_signal`) jo time ya `-1` lautaye.
