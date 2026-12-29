Mele ke stalls ke ek din ka summary banao.

**`day_board(stalls)` likho.** `stalls` tuples `(name, coupons, complaints)` ki list hai: jama hue coupons aur mili shikayatein.

**Ye teen cheezon ka tuple return karta hai:**
1. din ke kul coupons;
2. sabse **busy** stall ka naam: sabse zyada coupons; barabar ho to kam complaints; phir bhi barabar ho to list me **pehle** wala;
3. sabse **shaant** stall ka naam: sabse kam complaints; barabar ho to zyada coupons; phir bhi barabar ho to list me **aakhri** wala.

Bina stall wale din ka jawab `(0, "NONE", "NONE")` hai. List ko mat badlo. Function ke aas paas ka program likha hua hai.
