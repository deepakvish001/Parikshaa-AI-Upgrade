Wo event sequences gino jinme ticket queue theek `n`-ve event ke baad pehli baar khaali hoti hai.

Shift `s` pending tickets se shuru hoti hai. Har event do me se ek hai:

- **batch**: theek `k` naye tickets aate hain;
- **close**: theek ek ticket close hota hai.

Shift **us pehle pal khatam hoti hai jab koi ticket pending nahi**.

**Wo alag logs gino jinme shift theek `n`-ve event ke baad khatam ho**, modulo `M`. `M` ka prime hona zaroori nahi. Logs alag hain agar kisi position par ek me batch aur doosre me close ho.

Same `M` wale kai cases hain. Function `countLogs(cases, M)` likho (Python aur C me: `count_logs`) jo har case `(n, s, k)` ka ek jawab lautaye.
