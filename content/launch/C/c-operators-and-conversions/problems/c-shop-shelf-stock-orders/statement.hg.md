Ek wholesale dukaan shelf par rakhe sabun ki ginti `unsigned int` `have` mein rakhti hai. Har order ek `int` `order` hai. Positive order bars le jaata hai. Negative order return hai aur `-order` bars wapas rakhta hai.

**Do functions likho.**
- `compare_order(have, order)` `-1` return karta hai agar `order` `have` se chhota hai, `0` agar barabar hai aur `1` agar bada hai. Asli values compare karo: return har us stock se chhota hai jo zero ya zyada hai.
- `after_order(have, order)` `have - order` ki asli value `long long` mein return karta hai. Wo negative ho sakti hai.

Inke aas paas ka program har order par ye karta hai: result negative ho to order mana (`NO` aur kitne bars kam hain). `4000000000` se zyada ho to return mana (`FULL` aur purana stock). Warna stock result ban jaata hai (`OK` aur naya stock).
