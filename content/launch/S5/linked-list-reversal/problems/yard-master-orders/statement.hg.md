Itarsi shunting yard me `n` coaches ka ek rake ek line par khada hai. Coaches `1` se `n` tak numbered hain. Coach `h` engine ke paas juda hai, aur har coach `i` ke liye, `next[i]` wo coach hai jo coach `i` ke theek peeche juda hai, ya `0` agar coach `i` door wale sire par hai.

Yard master, Pandey ji, radio par ek ke baad ek `q` orders bhejte hain. Har order me do **positions** `l` aur `r` hain, engine wale sire se `1` se gini hui. Order ka matlab: positions `l` se `r` tak ke coaches ko turning triangle se ghuma kar lao, taaki wo **ulte kram** me wapas aayein. Position `l` se pehle aur position `r` ke baad wale coaches nahi hilte.

Har order rake par **waise hi** chalta hai jaisa pehle ke orders ne use chhoda. Jaise, rake `3 1 6 2 5 4` orders `2 4` aur phir `1 3` ke saath pehle `3 2 6 1 5 4` aur phir `6 2 3 1 5 4` banta hai.

**Saare orders ke baad engine wale sire se coach numbers print karo.**

Ek function `flipStretch(nxt, n, head, l, r)` likho (Python aur C me: `flip_stretch`) jo ek order ko **links badal kar** poora kare aur wo coach lautaye jo ab engine ke paas hai. Har order ke liye ise ek baar bulao. Array `nxt` me ek khaali slot hai, `nxt[n + 1]`, jise tum head ke aage ek **dummy** node ki tarah use kar sakte ho. Tum chaho to pointers ya references ke saath asli nodes bana sakte ho, ya array `nxt` use kar sakte ho jaise input use deta hai, jahan `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Rake me `5 · 10^4` coaches ho sakte hain aur `3 · 10^4` orders ho sakte hain. Har order ke liye poora rake dobara banana bahut dheema hai. Saare orders ke `r` ka jod zyada se zyada `2 · 10^6` hai, to ek order ka kaam `r` par nirbhar hona chahiye, `n` par nahi.
