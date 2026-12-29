Har query ke liye positions `l … r` ke andar ka sabse lamba tukda nikaalo jo ulta karne par apna hi partner ho.

`s` `n` lowercase letters ki string hai. 26 letters ki string `P` har letter ka **partner** deti hai: `P[0]` `a` ka partner hai, `P[1]` `b` ka, aur aise aage. Agar `y`, `x` ka partner hai to `x`, `y` ka partner hai. Letter khud apna partner ho sakta hai.

Length `k` ka tukda `t` **matching handover** hai agar har position `i` (`0` se) par `t[i]` ka partner `t[k-1-i]` ho. Tukda lagaatar hota hai.

**Har query `(l, r)` ke liye positions `l … r` ke poora andar wale sabse lambe matching handover ki length lautao.** Koi na ho to `0`.

Function `longestHandover(s, partner, queries)` likho (Python aur C me: `longest_handover`).
