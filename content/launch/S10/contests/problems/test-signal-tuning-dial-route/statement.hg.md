Ek field crew radio links se tower `1` se tower `n` tak ek test signal bhejti hai. Har link do towers ko jodta hai, dono taraf chalta hai, uska ek **travel time** `t` aur ek **channel** `c` hota hai.

Signal ke saath ek gol dial hai jis par channels `1, 2, …, D` hain. Koi link use karne se pehle dial par us link ka channel hona chahiye. Ek step **upar** ghumane (`x` se `x+1`, aur `D` se `1`) me `a` seconds lagte hain. Ek step **neeche** ghumane (`x` se `x−1`, aur `1` se `D`) me `b` seconds lagte hain. Dial tabhi ghum sakta hai jab signal kisi tower par ho, jitne steps chaho. Shuru me signal tower `1` par hai aur dial par `s` hai.

**Signal ko tower `n` tak pahunchane ka sabse kam total time batao, travel aur ghumana dono milakar.** Wo kisi tower ya link se ek se zyada baar guzar sakta hai. Pahunchne par dial par kuch bhi ho sakta hai.

Function `fastestSignal(n, D, a, b, s, links)` likho (Python aur C me: `fastest_signal`) jo time lautaye, ya `-1`.
