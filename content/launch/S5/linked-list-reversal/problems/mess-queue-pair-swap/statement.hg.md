Raat ke khaane ke samay Narmada Hostel ke students mess counter par ek queue me khade hote hain. `n` students hain, `1` se `n` tak numbered. Student `h` sabse aage khada hai, aur har student `i` ke liye, `next[i]` wo student hai jo student `i` ke theek peeche khada hai, ya `0` agar student `i` aakhri hai. Student `i` `v[i]` rotiyan maangega.

Ravivaar ko mess ka ek dostana niyam hai. Queue ko aage se jodiyon me baanta jaata hai: 1st aur 2nd student, 3rd aur 4th, aur aise hi aage. **Har jodi me dono students jagah badalte hain**, to jo peeche khada tha use pehle milta hai. Agar students ki ginti odd hai, to aakhri student ka koi saathi nahi aur wo **apni jagah rehta hai**.

Jaise, agar queue aage se `2 6 4 1 3` rotiyan maangti hai, to swap ke baad counter `6 2 1 4 3` sunta hai.

Tumhe kai queues milti hain. **Har ek ke liye swap ke baad aage se roti counts print karo.**

Ek function `swapPairs(nxt, n, head)` likho (Python aur C me: `swap_pairs`) jo har jodi ko **links badal kar** swap kare, roti counts adla-badli karke nahi, aur wo student lautaye jo ab sabse aage khada hai. Array `nxt` me ek khaali slot hai, `nxt[n + 1]`, jise tum head ke aage ek **dummy** node ki tarah use kar sakte ho. Tum chaho to pointers ya references ke saath asli nodes bana sakte ho, ya arrays `v` aur `nxt` use kar sakte ho jaise input unhe deta hai, jahan `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Do padosiyon ko swap karna teen arrows badalta hai, do nahi: jodi me aane wala arrow, dono ke beech ka arrow, aur jodi se bahar jaane wala arrow.
