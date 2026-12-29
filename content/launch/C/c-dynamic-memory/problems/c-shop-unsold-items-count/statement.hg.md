**Likho** `int day_report(int n, const int *sale, int q, int *best)`. `1` se `n` tak number wale items ki din ki sales se ye return karta hai ki **kitne items ek baar bhi nahi bike**, aur **sabse zyada bika item** `*best` mein likhta hai.

`sale` mein `q` sales mein se har ek ka item number hai. Kai items barabar baar bike hon to sabse chhota number lo. Kuch na bika ho to best item `0` hai.

Tum `take(bytes)`, `take_zeroed(count, size)` aur `give_back(p)` use kar sakte ho, jo `malloc`, `calloc` aur `free` jaise chalte hain aur tumhare blocks ginte hain. `take` ka block junk ke saath shuru hota hai. Size `0` maangne par `NULL` milta hai. **Function khatam hone se pehle har block wapas karo.**
