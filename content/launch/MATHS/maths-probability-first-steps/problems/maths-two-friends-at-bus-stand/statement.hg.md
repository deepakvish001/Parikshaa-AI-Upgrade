Ravi aur Meena mele jaane se pehle bus stand par milna chahte hain. Time shaam 4 baje se minutes me gina jaata hai. Ravi minute `0` aur minute `P` ke beech kisi random pal par pahunchta hai. Meena minute `0` aur minute `Q` ke beech kisi random pal par pahunchti hai. Random pal ka matlab hai ki window ka har instant barabar likely hai (sirf poore minute nahi), aur dono ek dusre par depend nahi karte.

Ravi aane ke baad `a` minute rukta hai, phir bus pakad leta hai. Meena aane ke baad `b` minute rukti hai. To wo milte hain agar baad wala pehle wale ke jaane se pehle aa jaaye (theek usi instant par aana bhi chalega).

**Har test case ke liye unke milne ki probability, lowest terms me fraction `p q` ke roop me print karo.**

Har jode (Ravi ka time, Meena ka time) ko ek `P × Q` rectangle ka ek point socho. Probability acche points ka area bata `P · Q` hai.

Function `meetChance(P, Q, a, b)` likho (Python aur C me: `meet_chance`) jo `p` aur `q` lautaye.
