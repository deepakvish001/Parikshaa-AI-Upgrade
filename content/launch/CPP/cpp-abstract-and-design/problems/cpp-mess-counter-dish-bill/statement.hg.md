College ki mess teen cheezein bechti hai, aur har ek ka paisa lene ka tareeka alag hai.

**Ek abstract class `Dish` likho jismein pure virtual function `int cost() const` ho, aur uske upar teen classes.** `Dish` ko virtual destructor chahiye.

- `Thali(r)`: `r` extra roti wali thali `60 + 8 * r` ki hai.
- `Chai(c)`: `c` cup, har ek 12 ka, par har teesra cup free hai.
- `Sweet(p)`: `p` piece, har ek 25 ka. Agar `p` 4 ya zyada hai, to total mein se ek baar 10 kam hota hai.

Classes ke aas paas ka program likha hua hai. Wo saare orders ek `vector<unique_ptr<Dish>>` mein rakhta hai, har ek se cost poochta hai, aur har cost aur total print karta hai.
