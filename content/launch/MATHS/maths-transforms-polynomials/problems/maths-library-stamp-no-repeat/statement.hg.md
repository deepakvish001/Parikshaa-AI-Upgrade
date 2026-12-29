`n` books hain, har ek par `0` se `2^m - 1` tak ka code; codes same ho sakte hain. `k` dino tak roz theek ek book li jaati hai, aur **lagataar do din same book kabhi nahi**. Same code wali do books phir bhi alag hain. **Stamp** saari `k` li gayi books ke codes ka XOR hai, book jitni baar li utni baar gino. (XOR bits milaata hai: result bit `1` jab dono bits alag hon, to `5 XOR 3 = 6`.)

**`0` se `2^m - 1` tak har stamp `x` ke liye batao kitni borrowing lists wo stamp deti hain, modulo 998244353.** Borrowing list din `1` se din `k` tak ki books ka sequence hai.

Function `stampCounts(m, k, code)` likho (Python aur C me: `stamp_counts`) jo ye `2^m` counts lautaye.
