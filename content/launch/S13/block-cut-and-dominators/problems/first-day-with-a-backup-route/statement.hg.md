Ek nayi metro me `n` stations hain aur abhi koi track nahi. Day `i` ko, `i = 1, 2, ..., m` ke liye, stations `u_i` aur `v_i` ke beech ek two-way track khulta hai. Koi track kabhi band nahi hota.

Do stations `a` aur `b` ke paas **backup route** tab hai jab unke beech do alag routes hon jo `a` aur `b` ke alawa koi station share nahi karte. Route kisi station par do baar nahi jaata. `a` aur `b` ke beech ka seedha track bhi ek route hai.

Office ke `q` sawaal hain. **Har pair `a`, `b` ke liye wo pehla din batao jiske khatam hone par dono stations ke paas backup route ho.** Agar day `m` ke baad bhi nahi hai, to jawab `-1` hai.

Function `firstBackupDays(n, tracks, asks)` likho (Python aur C me: `first_backup_days`) jo sawaalon ke kram me jawab lautaye.
