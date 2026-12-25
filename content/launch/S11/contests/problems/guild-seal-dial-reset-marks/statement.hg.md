Jewellers' guild apni account books par date ek dial se daalti hai. Dial par `1` se `p - 1` tak ka number dikhta hai, jahan `p` ek **prime** hai. Aaj us par `x` hai.

Dial par `k` **nishaan** hain. Nishaan `i` ek jodi `s_i`, `t_i` hai, aur saare `s_i` alag hain. Har raat dial ke number `v` ke saath theek ek cheez hoti hai:

- agar `v` kisi `s_i` ke barabar hai, to dial `t_i` par set ho jaata hai;
- warna dial `(v · a) mod p` ho jaata hai.

**`T` raaton ke baad dial par kaunsa number dikhega?**

Function `dialAfter(p, a, x, T, marks)` likho (Python aur C me: `dial_after`) jo wo number lautaye. `T` `10^18` tak ho sakta hai.
