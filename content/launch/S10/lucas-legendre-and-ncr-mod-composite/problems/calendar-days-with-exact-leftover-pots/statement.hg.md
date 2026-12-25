Ek maali ka calendar day `0` se shuru hota hai. Day `n` par wo `0` se `n` tak number wale `n + 1` gamle rakhta hai, aur gamle `k` me theek `C(n, k)` beej daalta hai. Yahan `C(n, k)` matlab `n` cheezon me se `k` chunne ke tareeke.

Wo beej `p` ke packets me bharta hai, jahan `p` prime hai. Gamla **bikhra** hai agar uske beej bina kuch bache pack na ho sakein, yaani `p`, `C(n, k)` ko divide nahi karta.

**Day `A` se `B` tak (dono shaamil) aise din gino jinme theek `X` bikhre gamle hain.**

Function `countDays(A, B, p, X)` likho (Python aur C me: `count_days`) jo aise dinon ki ginti lautaye.
