Wayanad me kaali mirch ka ek pahaad plots ka grid hai, jisme `r` rows aur `c` columns hain. Row `i`, column `j` ka plot khareedne se `profit[i][j]` rupaye milte hain; negative number ka matlab nuksaan hai. Trader kam se kam ek plot khareedta hai, aur uske khareede plots **connected** hone chahiye: wo unme se kisi bhi do ke beech sirf khareede plots par chalkar jaa sakta hai, har step common side se.

Jo plots wo nahi khareedta, wo groups banate hain. Aise do plots ek group me hain agar wo **side ya kone** par chhoote hain, ya aise chhoone ki chain unhe jodti hai. Group ek **pocket** hai agar uska koi plot pehli ya aakhri row me aur pehle ya aakhri column me nahi hai. Pocket me pakshi aaram se reh sakte hain, kyunki uski zameen use chaaron taraf se band karti hai.

Sarkar permit sirf us estate ko deti hai jisme **theek `k` pockets** hon.

**Theek `k` pockets wali estate ka sabse bada kul profit nikaalo.** Agar aisi koi estate nahi hai, to `IMPOSSIBLE` print karo.

Function `bestPurchase(r, c, k, profit)` likho (Python aur C me: `best_purchase`). Wo sabse bada profit lautata hai, ya "impossible" ke liye di hui value.
