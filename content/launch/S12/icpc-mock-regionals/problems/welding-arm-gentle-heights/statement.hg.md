**Har point par height `b_i` (koi bhi whole number) aise chuno ki total error sabse chhota ho. Wo error lautao.**

- Seam me `n` points hain. Point `i` par uski height `a_i` hai.
- Ek point se agle tak arm **zyada se zyada `U` upar** aur **zyada se zyada `D` neeche** ja sakta hai: `-D ≤ b_{i+1} - b_i ≤ U`.
- Error saare points par `|b_i - a_i|` ka sum hai.
- Pehli height `b_1` free hai.

Function `leastError(a, U, D)` likho (Python aur C me: `least_error`).
