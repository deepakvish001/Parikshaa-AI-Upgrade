Locksmith guild ke paas ek gol taala hai jisme circle me `n` pin holes hain, number `0` se `n - 1`. Hole `i` me zyada se zyada `b_i` height ka daant aa sakta hai. Ek gol chaabi bhi hai jisme circle me `n` daant hain. Daant `j` ki height `a_j` hai.

Chaabi ko `r` steps ghumakar daala ja sakta hai, `0 ≤ r < n`. Tab daant `(i + r) mod n` hole `i` ke upar baithta hai. Jo daant apne hole se ooncha hai use fit karne ke liye ghisna padta hai, aur ek unit height ghisne ka kaam ek unit hai. Hole se chhote daant ko kuch nahi chahiye.

**Saare turns `r` me sabse kam total kaam, us kaam wala sabse chhota turn, aur aise turns ki ginti batao.** Har turn alag se judge hota hai, bina ghisi chaabi se.

Function `bestTurn(n, a, b)` likho (Python aur C me: `best_turn`) jo ye teen numbers lautaye.
