Dome radius `R` ka sphere hai jiska centre `(0, 0, 0)` hai. Camera aise point `(x, y, z)` par lag sakta hai jiske coordinates **integer** hon aur jo theek uske upar ho: `x² + y² + z² = R²`. Height `z` hai, negative bhi ho sakti hai.

**`q` sawaalon `lo hi` me se har ek ke liye `lo ≤ z ≤ hi` wale camera spots gino.** Koi bhi coordinate alag ho to spots alag hain.

Ek kaam ki baat. `m > 0` ke liye `x² + y² = m` wale integer pairs `(x, y)` ki ginti 0 hai agar `4t+3` roop ka koi prime `m` me odd baar aata hai. Warna wo `4 · (e1+1) · (e2+1) · ...` hai, jahan `e1, e2, ...` `m` me `4t+1` roop wale primes ke exponents hain. `m = 0` ke liye ek pair hai.

Function `countSpots(R, queries)` likho (Python aur C me: `count_spots`) jo har sawaal ki ek ginti lautaye.
