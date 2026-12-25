Ek bus depot me `n` duties hain, duty book ke kram me `1` se `n` tak numbered. Book time se sorted nahi hai. Duty `i` minute `starts[i]` par shuru hoti hai aur minute `ends[i]` par khatam hoti hai. Koi do duties ek hi minute par shuru nahi hoti.

Duty `i` ke baad driver aisi duty le sakta hai jo minute `ends[i]` par ya uske baad shuru ho. Use inme se sabse jaldi shuru hone wali chahiye.

**Har duty ke liye us agli duty ka number batao, ya koi na ho to `-1`.**

Jo duty usi minute khatam ho jaye jis par shuru hui (ek quick signature job), wo apni khud ki agli duty ho sakti hai, kyunki wo apne end par shuru hoti hai.

Function `nextDuty(starts, ends)` likho (Python aur C me: `next_duty`) jo duty book ke kram me `n` answers lautaye. C me unhe array `answer` me likho.
