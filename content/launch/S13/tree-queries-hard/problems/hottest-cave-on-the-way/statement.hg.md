Ek mine me `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave kisi purani cave se khodi gayi, dono ke beech ek tunnel hai. To kisi bhi do caves ke beech theek ek raasta hai.

Kuch caves me koyla sulagta hai aur cave ko garam karta hai. Kuch me fan use thanda karta hai. Cave ki **heat** uske normal temperature se gini jaati hai, to wo negative bhi ho sakti hai. Har cave ki ek **speed** hai: uski heat har minute itni badhti hai, aur speed negative ho to ghat-ti hai. Minute `0` par har cave ki heat `0` aur speed `0` hai.

Phir `q` cheezein hoti hain. Line `j` theek minute `j` par hoti hai aur inme se ek hai:

- `1 v r`: ab se cave `v` ki speed `r` hai. Minute `j` par uski heat achanak nahi badalti; minute `j + 1` par wo minute `j` se `r` zyada hai.
- `2 u v`: ek team `u` se `v` tak chalna chahti hai aur poochhti hai ki kitni garmi milegi.

**Kind `2` ki har line ke liye `u` se `v` ke raaste ki saari caves me minute `j` par sabse badi heat batao**, `u` aur `v` ko milakar. Team ko jawab turant milta hai, to sirf isi minute ki heat ginti hai.

Function `hottestOnRoute(n, p, ops)` likho (Python aur C me: `hottest_on_route`) jo jawab kram se lautaye.
