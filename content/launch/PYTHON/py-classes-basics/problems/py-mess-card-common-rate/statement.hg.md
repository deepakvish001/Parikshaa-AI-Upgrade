Hostel mess sabse per plate ek hi rate leti hai, shuru mein `30` rupaye. Manager ye common rate badal sakta hai. Kuch students ko kuch time ke liye apna special rate bhi milta hai.

**Class `MessCard` likho.**

- Class ka ek attribute `rate` hai, jo `30` hai aur saare cards mein share hota hai.
- `MessCard(name)` `name` store karta hai aur card ke apne `plates` ko `0` karta hai.
- `card.eat()` ek plate jodta hai.
- `card.bill()` `plates` guna wo rate return karta hai jo is card par **abhi** lagu hai.

Class ke aas paas ka program common rate ko `MessCard.rate = x` se badalta hai, ek card ko `card.rate = x` se special rate deta hai, aur special rate wapas bhi le leta hai. Jis card ka special rate nahi hai use common rate hi follow karna hai, card banne ke baad badla hua rate bhi.
