Har query ke liye tree path ki saari caves me is minute ki sabse badi heat batao.

- `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave se us purani cave tak tunnel hai jisse wo khodi gayi, to kinhi do caves ke beech theek ek raasta hai.
- **Heat** cave ke normal temperature se gini jaati hai, to wo negative bhi ho sakti hai.
- Har cave ki ek **speed** hai: heat har minute itni badhti hai, aur speed negative ho to ghat-ti hai.
- Minute `0` par har cave ki heat `0` aur speed `0` hai.

Phir `q` cheezein hoti hain. Line `j` theek minute `j` par hoti hai:

- `1 v r`: ab se cave `v` ki speed `r` hai. Minute `j` par uski heat achanak nahi badalti; minute `j + 1` par wo minute `j` se `r` zyada hai.
- `2 u v`: `u` se `v` tak chalne me kitni garmi milegi?

**Kind `2` ki har line ke liye `u` se `v` ke raaste ki saari caves me minute `j` par sabse badi heat lautao**, `u` aur `v` ko milakar. Sirf isi minute ki heat ginti hai.

`hottestOnRoute(n, p, ops)` likho (Python aur C me: `hottest_on_route`) jo jawab kram se lautaye.
