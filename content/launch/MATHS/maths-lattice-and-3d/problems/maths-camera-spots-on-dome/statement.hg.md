Ek film set par radius `R` ka bada gol dome hai, jiska centre `(0, 0, 0)` hai. Camera sirf aise point `(x, y, z)` par lag sakta hai jiske coordinates **integer** hon aur jo theek dome par ho: `x² + y² + z² = R²`. Height `z` hai, aur negative bhi ho sakti hai kyunki set ka neeche wala aadha hissa bhi hai.

Tumhe `q` sawaal `lo hi` milte hain. **Har ek ke liye `lo ≤ z ≤ hi` wale camera spots gino.** Spots alag hain agar teen me se koi bhi coordinate alag ho.

Ek kaam ki baat jo tum use kar sakte ho. `m > 0` ke liye `x² + y² = m` wale integer pairs `(x, y)` ki ginti 0 hai agar `4t+3` roop ka koi prime `m` me odd baar aata hai. Warna wo `4 · (e1+1) · (e2+1) · ...` hai, jahan `e1, e2, ...` `m` me `4t+1` roop wale primes ke exponents hain. `m = 0` ke liye ek pair hai.

Function `countSpots(R, queries)` likho (Python aur C me: `count_spots`) jo har sawaal ki ek ginti lautaye.
