Text `t` ke har substring ke liye wo sabse lamba pattern `p` ka opening nikaalo jispar wo khatam hota hai.

`p` ka **opening** uske pehle `L` letters hain, `L` 1 se `p` ki length tak. Query `l r` ka matlab `t` ke letters position `l` se position `r` tak.

**Har query ke liye `p` ke us sabse lambe opening ki length do jispar ye tukda khatam hota hai.** Opening poora tukde ke andar hona chahiye. Koi nahi to jawab `0`. Queries text ko badalti nahi.

Function `clippingOpenings(p, t, queries)` likho (Python aur C me: `clipping_openings`) jo har query ki ek length kram se lautaye.
