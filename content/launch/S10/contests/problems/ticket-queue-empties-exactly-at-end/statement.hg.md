Ek delivery app ka refund desk apni night shift `s` pending tickets ke saath shuru karta hai. Phir **events** ek-ek karke hote hain. Har event do me se ek tarah ka hai:

- **batch**: theek `k` naye tickets aate hain;
- **close**: desk theek ek ticket band karta hai.

Shift **us pehle pal** khatam hoti hai jab koi ticket pending nahi rehta. Shift ka log uske events ka kram hai.

**Wo alag logs gino jinme shift theek `n`-ve event ke baad khatam hoti hai.** Do logs alag hain agar kisi position par ek me batch aur doosre me close ho. Ginti bahut badi ho sakti hai, to use modulo `M` do. Dhyan rahe, `M` ka prime hona zaroori nahi.

Tumhe kai cases milte hain jinka `M` ek hi hai. Function `countLogs(cases, M)` likho (Python aur C me: `count_logs`) jo har case `(n, s, k)` ka ek jawab lautaye.
