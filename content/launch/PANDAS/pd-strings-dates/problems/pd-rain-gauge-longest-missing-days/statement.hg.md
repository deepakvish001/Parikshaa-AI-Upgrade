Ek farm rain gauge ka log rakhta hai. Kuch din likhe hi nahi gaye. Kuch rows mein `-` hai kyunki koi gauge padh nahi paaya. Ek din ki do rows bhi ho sakti hain.

Din **covered** hai agar uski kam se kam ek row mein number hai (0 bhi number hai). **Log ki sabse purani date se sabse nayi date tak** har calendar din dekho, `-` wali rows ko bhi gin kar range banao. Jo din covered nahi, wo **missing** hai.

**`missing_days(df)` likho.** `df` mein text column `date` (`YYYY-MM-DD`) aur column `mm` hai, jo log mein `-` ho to `NaN` hota hai. `(count, longest, start)` return karo: missing dino ki ginti, lagataar missing dino ke sabse lambe run ki lambai, aur us run ka pehla din `YYYY-MM-DD` mein. Do runs barabar lambe hon to pehle wala lo. Koi din missing na ho to `(0, 0, "NONE")`.
