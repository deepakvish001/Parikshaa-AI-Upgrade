Ek mine me `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave kisi purani cave se khodi gayi, dono ke beech ek tunnel hai. To kisi bhi do caves ke beech theek ek raasta hai.

Mine me rassiyan bichhayi jaati hain aur phir hatayi jaati hain. Tumhe ek ke baad ek `q` lines milti hain. Line `i` inme se ek hai:

- `1 u v`: `u` se `v` tak ke raaste ki saari tunnels me ek rassi bichhti hai. Agar `u = v` hai, to rassi isi cave ke andar rehti hai aur kisi tunnel me nahi hoti.
- `2 i`: jo rassi line `i` me bichhayi gayi thi, wo hatayi jaati hai. Lines 1 se gini jaati hain. Ye hamesha isse pehle ki kind `1` wali line hoti hai, aur uski rassi abhi wahin hai.
- `3 u v`: ek chhoti lift `u` se `v` tak jaana chahti hai. Rassi uske raaste me aati hai agar rassi aur lift ka raasta **kam se kam ek tunnel share** karte hain. Agar wo sirf kisi cave ke andar milte hain, to koi dikkat nahi.

**Kind `3` ki har line ke liye batao ki is waqt kitni rassiyan raaste me aati hain.** Har rassi ek baar ginti hai, chahe wo raaste ke saath kitni bhi tunnels share kare. Lift kuch nahi badalti.

Function `ropesMet(n, p, ops)` likho (Python aur C me: `ropes_met`) jo jawab kram se lautaye.
