Shanti Niketan Vidyalaya ke sports day par Class 7 ke students march-past me ek line me chalte hain. `n` students hain, `1` se `n` tak numbered. Student `h` sabse aage chalta hai, aur har student `i` ke liye, `next[i]` wo student hai jo student `i` ke theek peeche chalta hai, ya `0` agar student `i` sabse aakhir me chalta hai. Student `i` ke haath me number `v[i]` wala placard hai.

March se theek pehle Kulkarni ma'am line ka ek hissa ulta karna chahti hain. Wo do **positions** bolti hain, `l` aur `r`, line ke aage se `1` se gini hui. Positions `l` se `r` tak ke students ko **ulte kram** me chalna hai. Position `l` se pehle aur position `r` ke baad wale sab apni jagah rakhte hain.

Jaise, agar aage se placards `5 12 26 40 31 7` padhte hain, aur `l = 2`, `r = 5`, to nayi line `5 31 40 26 12 7` padhti hai.

Tumhe kai lines milti hain. **Har ek ke liye badlaav ke baad aage se placard numbers print karo.**

Ek function `reverseBetween(nxt, n, head, l, r)` likho (Python aur C me: `reverse_between`) jo positions `l` se `r` tak **links badal kar** ulta kare, aur wo student lautaye jo ab sabse aage chalta hai. Array `nxt` me ek khaali slot hai, `nxt[n + 1]`, jise tum head ke aage ek **dummy** node ki tarah use kar sakte ho. Tum chaho to pointers ya references ke saath asli nodes bana sakte ho, ya arrays `v` aur `nxt` use kar sakte ho jaise input unhe deta hai, jahan `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** `l` aur `r` line me positions hain, student numbers nahi. Position `1` student `h` hai, position `2` `next[h]` hai, aur aise hi aage. Jab `l = 1`, sabse aage chalne wala student badal jaata hai.
