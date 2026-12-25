Ek mela kai din chalta hai. Har din ki ek list hai jisme us din khule stalls hain. Stall ek tuple `(name, coupons, complaints)` hai: jama hue coupons aur mili shikayatein.

**`day_board(stalls)` likho**, ek din ke liye. Ye teen cheezon ka tuple deta hai:
1. din ke kul coupons;
2. sabse **busy** stall ka naam: sabse zyada coupons; barabar ho to kam complaints; phir bhi barabar ho to list mein **pehle** wala;
3. sabse **shaant** stall ka naam: sabse kam complaints; barabar ho to zyada coupons; phir bhi barabar ho to list mein **aakhri** wala.

Bina stall wale din ka jawab `(0, "NONE", "NONE")` hai. List ko mat badlo. Function ke aas paas ka program likha hua hai.
