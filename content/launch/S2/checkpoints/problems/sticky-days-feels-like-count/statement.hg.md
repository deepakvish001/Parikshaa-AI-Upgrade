Ek weather app `n` dino ka temperature `t[i]` aur humidity `h[i]` likhta hai. Humid hawa zyada garam lagti hai. App ke hisaab se jab `h`, `60` se zyada ho, to din **mehsoos hota hai** `t + (h - 60) / 4` degree jaisa, whole-number division se (remainder chhod do). Nahi to wo bas `t` jaisa lagta hai.

**Wo din gino jo `limit` degree ya usse zyada jaise lagte hain.**

Function `hotDays(t, h, limit)` likho (Python aur C me: `hot_days`) jo ye ginti lautaye.
