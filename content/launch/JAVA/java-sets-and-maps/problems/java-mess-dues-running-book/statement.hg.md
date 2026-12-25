Mess manager likhta hai ki har student par kitna baaki hai. Udhaar khana due mein **jodta** hai, payment due se **ghatata** hai. Student due se zyada bhi de sakta hai; tab due negative hota hai (advance paisa).

**Class `DuesBook` likho**, paanch methods ke saath:

- `int eat(String name, int rupees)` `name` ke due mein jodta hai aur naya due return karta hai.
- `int pay(String name, int rupees)` due se ghatata hai aur naya due return karta hai.
- `int due(String name)` due return karta hai, jis par kuch baaki nahi uske liye `0`.
- `boolean sameDue(String a, String b)` `true` deta hai agar dono students ke due barabar hain.
- `int open()` batata hai ki kitne students ka due **zero nahi** hai.

Class ke aas paas ka program likha hua hai.
