Mess ke gate par chaar khaane milte hain: `enum Meal { TEA, BREAKFAST, LUNCH, DINNER }`. Inke price constants `0`, `30`, `65` aur `55` rupaye hain. Student ke paas `coupons` aur `wallet` paisa hai. Gate ke results `enum Way { BLOCKED, FREE, BY_COUPON, BY_WALLET }` hain.

Teen checks pehle se likhe hain, aur **har ek call hone par ek letter print karta hai**: `ask_card()` `C`, `ask_coupon()` `U`, `ask_wallet(price)` `W`.

**Chaar functions likho.**
- `price_of(meal)` price return karta hai.
- `gate(price)`: card nahi to result `BLOCKED`. Card ho to free khaana `FREE`. Warna coupon ho to `BY_COUPON`, nahi to kaafi paisa ho to `BY_WALLET`, warna `BLOCKED`. **Check tabhi call karo jab uska jawab abhi bhi chahiye.**
- `meals_left(money, price)` batata hai ki paisa aise kitne khaane aur khareed sakta hai, ya free khaane ke liye `-1`.
- `slip(way)` wahi karta hai jo ye purani line karti hai, do global counters ke saath, aur `code` return karta hai: `code = (visits++, blocked += way == BLOCKED ? 1 : 0, visits * 10000 + blocked);`

Inke aas paas ka program har visit ke baad coupon ya paisa kaat leta hai.
