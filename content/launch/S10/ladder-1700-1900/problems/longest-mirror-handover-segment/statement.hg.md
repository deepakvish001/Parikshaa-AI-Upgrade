Crew log `n` lowercase letters ka string `s` hai, har flight ka ek duty code. Rule book har letter ko ek **partner** deti hai: 26 letters ka string `P`, jisme `P[0]` letter `a` ka partner hai, `P[1]` letter `b` ka, aur aage aise hi. Agar `y`, `x` ka partner hai to `x` bhi `y` ka partner hai. Koi letter apna hi partner ho sakta hai.

Log ka length `k` wala tukda `t` **matching handover** hai agar har position `i` (`0` se) par `t[i]` ka partner `t[k-1-i]` ho.

**Har query `(l, r)` ke liye positions `l … r` ke poori tarah andar wale sabse lambe matching handover ki length batao.** Tukda contiguous hota hai. Agar koi nahi, to jawab `0` hai.

Function `longestHandover(s, partner, queries)` likho (Python aur C me: `longest_handover`) jo har query ki length lautaye.
