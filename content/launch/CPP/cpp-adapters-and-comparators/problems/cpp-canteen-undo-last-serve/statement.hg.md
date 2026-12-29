**Class `Counter` likho**. Har order ko token milta hai: 1, 2, 3, … aane ke order mein, aur pakne mein kuch `minutes` lagte hain. Counter hamesha waiting orders mein se **sabse kam minutes** wala serve karta hai; barabar hon to **chhota token**.

**Undo** **sabse haal ka serve jo abhi wapas nahi liya gaya** wapas leta hai: wo order apne purane token aur minutes ke saath phir wait karta hai. Undo kai baar dab sakta hai, har baar aur peeche.

**Class `Counter` likho:**
- `void add(int minutes)` agle token ke saath order jodta hai.
- `int serve()` ek order serve karke uska token return karta hai, ya `-1` agar koi wait nahi kar raha.
- `int undo()` ek serve wapas leta hai aur wo token return karta hai, ya `-1` agar wapas lene ko kuch nahi.

Class ke aas paas ka program likha hua hai.
