Nehru Nagar school ke saalana fest me lucky draw ek mazedaar tareeke se hota hai. Jiske paas ticket hai wo ground par ek lambi line me khada hota hai. Koi poori line nahi dekh sakta; har vyakti sirf ye jaanta hai ki uske **theek peeche** kaun khada hai. Log `1` se `n` tak numbered hain, par numbers sirf label hain: line kisi bhi kram me ho sakti hai.

`h` sabse aage khada vyakti hai. Har vyakti `i` ke liye, `next[i]` wo vyakti hai jo `i` ke theek peeche hai, ya `0` agar `i` aakhri hai.

Principal ek number `k` bolti hain. Inaam us vyakti ko milta hai jo **peeche se `k`-va** hai: `k = 1` aakhri vyakti hai, `k = 2` aakhri ke aage wala, aur aise hi aage. Agar line me `k` se kam log hain, to is round me koi nahi jeetta.

**Har line ke liye, peeche se `k`-ve vyakti ka ticket number print karo, ya `none` agar line me `k` se kam log hain.**

Ek function `kthFromEnd(nxt, head, k)` likho jo wo vyakti lautaye, ya `0` agar koi nahi. Line par **ek baar** chalo, pehle gine bina, aur `O(1)` extra memory use karo. Tum pointers ya references ke saath asli nodes bana sakte ho, ya input jaise arrays deta hai unhi par kaam kar sakte ho; array wale tareeke me ek index pointer ka kaam karta hai aur `0` `nullptr` / `null` ka.

> **Note:** `k` `n` se bada ho sakta hai, `10^5` tak. Jab `k = n`, jawab sabse aage wala vyakti hai; jab `k = n + 1`, jawab `none` hai.
