Itarsi yard me Narmada Express ka rake apne engine ke peeche khada hai. Isme `n` coaches hain, aur har coach par ek number painted hai, `1` se `n` tak. Numbers kram ke baare me kuch nahi batate: coach `1` rake me kahin bhi ho sakta hai.

Yard kram ko links ki ek chain ki tarah rakhta hai. `h` us coach ka number hai jo engine ke theek peeche juda hai. Har coach `i` ke liye, `next[i]` us coach ka number hai jo coach `i` ke peeche juda hai, ya `0` agar coach `i` aakhri hai.

Diwali ki bheed hai, isliye yard master Sharma ji `q` extra coaches jodte hain, ek-ek karke. `k`-va extra coach number `n + k` paata hai. Har order ek number `x` hai:

- agar `x ≥ 1`, naya coach **coach `x` ke theek peeche** juda jaata hai, coach `x` aur uske peeche wale coach ke beech;
- agar `x = 0`, naya coach **engine ke theek peeche** juda jaata hai, abhi ke pehle coach ke aage.

Coach `x` hamesha pehle se rake me hota hai: pehle `n` coaches me se ek, ya pehle joda gaya koi extra coach.

**Saare `q` orders ke baad, engine se rake ke end tak coach numbers print karo.**

Ek function `insertAfter(nxt, head, x, c)` likho (Python aur C me: `insert_after`) jo naye coach `c` ko order `x` ke hisaab se jode aur badlaav ke baad pehle coach ka number lautaye. Tum pointers ya references se asli nodes bana sakte ho, ya links ko array `nxt` me rakh sakte ho jaise input deta hai; array lesson wala CP tareeka hai, jahan ek index pointer ka kaam karta hai aur `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Har naye coach ke liye do links badalte hain. Unhe sahi kram me karo: pehle naya coach `x` ke peeche wale coach ko pakadta hai, phir `x` naye coach ki taraf point karta hai. Ulta kram baaki rake ko kho deta hai.
