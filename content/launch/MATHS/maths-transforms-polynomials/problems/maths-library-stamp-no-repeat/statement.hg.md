Library me `n` books hain. Har book par ek shelf code hai, `0` se `2^m - 1` tak ka integer. Alag books ka code same ho sakta hai.

Meera `k` din ka challenge leti hai. Har din wo theek ek book leti hai aur agli subah lauta deti hai. **Wo lagataar do din same book kabhi nahi leti.** Same code wali do alag books phir bhi alag books hain.

Aakhir me use ek **stamp** milta hai: saari `k` li gayi books ke codes ka XOR, book jitni baar li gayi utni baar gino. XOR do numbers ko binary me bit dar bit milaata hai: result ka bit tabhi `1` hota hai jab dono bits alag hon. Jaise `5 XOR 3 = 6`.

**Har stamp `x` ke liye, `0` se `2^m - 1` tak, batao kitni borrowing lists wo stamp deti hain, modulo 998244353.** Borrowing list matlab din `1` se din `k` tak ki books ka sequence.

Function `stampCounts(m, k, code)` likho (Python aur C me: `stamp_counts`) jo ye `2^m` counts lautaye.
