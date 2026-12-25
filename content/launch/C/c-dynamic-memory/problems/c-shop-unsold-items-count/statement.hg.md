Ek dukaan `1` se `n` tak number wale items bechti hai. Raat ko owner ke paas din ki sales ki list hai, har sale ka ek item number. Use jaanna hai ki **kitne items ek baar bhi nahi bike** aur **kaunsa item sabse zyada bika**. Kai items barabar baar bike hon to sabse chhota number lo. Kuch na bika ho to best item `0` hai.

**Likho** `int day_report(int n, const int *sale, int q, int *best)`. Wo na bike items ki ginti return karta hai aur best item `*best` mein likhta hai.

Tum `take(bytes)`, `take_zeroed(count, size)` aur `give_back(p)` use kar sakte ho, jo `malloc`, `calloc` aur `free` jaise chalte hain aur tumhare blocks ginte hain. `take` ka block junk ke saath shuru hota hai. Size `0` maangne par `NULL` milta hai. **Function khatam hone se pehle har block wapas karo.**
