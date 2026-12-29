Aisi mess card class likho jisme saare cards ek common rate follow karein, jab tak card ka apna rate na ho.

**Class `MessCard` likho.**

- Class ka ek attribute `rate` hai, jo `30` hai aur saare cards me share hota hai.
- `MessCard(name)` `name` store karta hai aur card ke apne `plates` ko `0` karta hai.
- `card.eat()` ek plate jodta hai.
- `card.bill()` `plates` guna wo rate return karta hai jo is card par **abhi** lagu hai.

Class ke aas paas ka program common rate ko `MessCard.rate = x` se badalta hai, ek card ko `card.rate = x` se special rate deta hai, aur special rate wapas bhi le leta hai. Jis card ka special rate nahi hai use common rate hi follow karna hai, card banne ke baad badla hua rate bhi.
