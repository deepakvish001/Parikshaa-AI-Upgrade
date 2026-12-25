Ek SMS company scam texts filter karti hai. Ek **rule** me `m` positions hain. Har position par wo letters likhe hain jo wahan **expected** hain, jaise `ae` matlab `a` ya `e`.

Text `s` ki `m` padosi letters wali har window dekho. **Slip** window ki wo position hai jiska letter rule ki usi position ke expected letters me nahi hai. Window **suspicious** hai agar usme zyada se zyada `k` slips hon.

**Suspicious windows gino, aur batao pehli kahan se shuru hoti hai.** `s` ki positions 1 se number ki gayi hain. Agar koi suspicious window nahi hai, to dono numbers 0 hain.

Function `findScams(k, rule, s)` likho (Python aur C me: `find_scams`) jo ginti aur start lautaye.
