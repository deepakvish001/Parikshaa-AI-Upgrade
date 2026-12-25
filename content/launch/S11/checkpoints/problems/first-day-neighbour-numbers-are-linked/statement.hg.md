`n` customs posts hain, number `1` se `n`. Shuru me koi do jude nahi hain. Din `i` (1 se `m`) par posts `a_i` aur `b_i` ke beech ek two-way tunnel khulta hai, aur khula rehta hai. Do posts **linked** hain jab ek se doosre tak khule tunnels se, kisi bhi post se hokar, chal kar pahunch sakein.

Tumhe `q` sawaal `(l, r, k)` milte hain. **Wo pehla din kaunsa hai jiske aakhir me lagataar number wale koi `k` posts, sab `l` se `r` ke andar, aapas me linked hon?** Matlab posts `x, x+1, ..., x+k-1` jahan `l ≤ x` aur `x+k-1 ≤ r`. Agar ye kisi tunnel ke khulne se pehle hi sach hai to `0`, aur kabhi na ho to `-1`.

Function `firstDays(n, tunnels, questions)` likho (Python aur C me: `first_days`) jo har sawaal ka ek jawab lautaye.
