Rain gauge ke log me missing din dhoondho. Kuch din likhe hi nahi gaye, kuch rows me `-` hai, aur ek din ki do rows bhi ho sakti hain.

Din **covered** hai agar uski kam se kam ek row me number hai (0 bhi number hai). **Log ki sabse purani date se sabse nayi date tak** har calendar din dekho, `-` wali rows ko bhi gin kar range banao. Jo din covered nahi, wo **missing** hai.

**`missing_days(df)` likho.** `df` me text column `date` (`YYYY-MM-DD`) aur column `mm` hai, jo log me `-` ho to `NaN` hota hai.

**`(count, longest, start)` return karo:** missing dino ki ginti, lagataar missing dino ke sabse lambe run ki lambai, aur us run ka pehla din `YYYY-MM-DD` me. Do runs barabar lambe hon to pehle wala lo. Koi din missing na ho to `(0, 0, "NONE")`.
