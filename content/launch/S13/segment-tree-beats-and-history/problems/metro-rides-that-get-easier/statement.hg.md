Kolkata ki ek metro line me ek line me `n` stations hain. Station `i` ke platform par `c_i` log hain.

Ek safar station `a` se baad wale station `b` tak jaata hai (`a < b`) aur beech ke saare stations se guzarta hai. Meena safar `a → b` ko **easy** kehti hai agar ye dono baatein sahi hon:

- `a` se `b` tak kisi station par station `a` se zyada log nahi hain.
- `a` se `b` tak kisi station par station `b` se kam log nahi hain.

Yaani wo safar ki sabse zyada bheed se shuru karti hai aur sabse kam bheed par khatam. Barabar numbers chalte hain: raste ke kisi aur station par `a` jitne hi zyada, ya `b` jitne hi kam log ho sakte hain.

`q` sawaal hain. **Sawaal `l r` ke liye wo easy safar gino jo stations `l` se `r` ke andar rehte hain, yaani `l ≤ a < b ≤ r`.**

Function `easyRides(crowd, questions)` likho (Python aur C me: `easy_rides`) jo jawab sawaalon ke order me lautaye.
