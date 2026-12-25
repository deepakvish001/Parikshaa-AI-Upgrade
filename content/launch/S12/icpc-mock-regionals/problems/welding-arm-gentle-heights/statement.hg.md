Ek welding robot `n` points wali ek seam follow karta hai. Point `i` par seam ki height `a_i` hai. Robot ki tip ki height `b_i` tum chunte ho, koi bhi whole number.

Arm jhatka nahi de sakta: ek point se agle tak wo **zyada se zyada `U` upar** aur **zyada se zyada `D` neeche** ja sakta hai. Yaani `-D ≤ b_{i+1} - b_i ≤ U`.

Weld ka error saare points par `|b_i - a_i|` ka sum hai.

**Sabse chhota possible error batao.** Pehli height `b_1` free hai.

Function `leastError(a, U, D)` likho (Python aur C me: `least_error`).
