`n` students ki queue ek linked list hai, aur student `i` `v[i]` rotiyan maangta hai. Aage se ise jodon me baanto (1st aur 2nd, 3rd aur 4th, …) aur **har jode ke dono students ko swap karo**. `n` odd ho to aakhri student wahin rehta hai. **Har queue ke liye swap ke baad aage se roti ki ginti print karo.** Jaise `2 6 4 1 3` se `6 2 1 4 3` banta hai.

Students `1` se `n` numbered hain. Student `h` sabse aage hai, aur `next[i]` student `i` ke peechhe wala, ya `0` agar `i` aakhri hai.

`swapPairs(nxt, n, head)` function likho (Python aur C me: `swap_pairs`) jo har joda **links badal kar** swap kare, roti ki ginti badal kar nahi, aur ab aage wala student lautaaye. `nxt` me ek spare slot `nxt[n + 1]` hai, jise head ke aage **dummy** node bana sakte ho. Chaho to asli nodes bana lo, ya `v` aur `nxt` hi use karo, jahan `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Do padosiyon ko swap karne me teen arrows badalte hain: joda me aane wala, dono ke beech wala, aur joda se bahar jaane wala.
