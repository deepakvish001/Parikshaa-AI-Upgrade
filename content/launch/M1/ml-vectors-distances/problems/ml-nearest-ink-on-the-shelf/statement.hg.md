Ek photo printing shop mein taiyaar syaahi ki ek shelf hai. Scanner har syaahi ko, aur photo ke har dot ko, unhi `d` channels mein naapta hai, har channel 0 se 255 tak ka poora number. Har dot us syaahi se chhapta hai jiske numbers uske apne numbers ke sabse paas hain.

Dot $q$ aur syaahi $x$ ki doori seedhi wali hai, jahan $j$ channels par chalta hai:

$$\text{dist}(q, x) = \sqrt{\sum_{j} (q_j - x_j)^2}$$

**`closest_ink(inks, dots)` likho.** `inks` ka shape `(k, d)` hai aur `dots` ka shape `(q, d)`. Dono `uint8` type ke arrays hain, jaise scanner deta hai. `q` lambai ke do 1-D arrays return karo: har dot ke liye sabse paas ki syaahi ka row number (0 se ginti) aur us tak ki doori. Agar kai syaahi barabar paas hon, to **sabse chhota** row number lo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai. Agar tumne koi input badla, to wo `the inputs were changed` line bhi print karta hai, aur jawab galat hai.

Har dot, har syaahi aur har channel par plain Python ka loop bade tests ke liye bahut dheema hai. Saare farq ka float array, `q` by `k` by `d`, 1 GB se zyada le sakta hai, aur judge 512 MB deta hai.
