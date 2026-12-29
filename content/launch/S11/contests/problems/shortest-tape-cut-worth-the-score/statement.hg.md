Tape lowercase letters ki string `tape` hai. `m` alag **signatures** hain; signature `i` ek lowercase word `w[i]` hai jiski value `v[i]` hai.

**Cut** tape ka ek contiguous tukda hai. Uski **worth**: har signature ki value utni baar jodo jitni jagah par wo poori tarah cut ke andar aati hai. Jagahein overlap ho sakti hain, aur alag signatures bhi.

**`K` se kam na ho aisi worth wala sabse chhota cut batao. Agar kai hain, to sabse pehle shuru hone wala lo.**

Function `shortestCut(w, v, K, tape)` likho (Python aur C me: `shortest_cut`) jo cut ki length aur uska 1-based start lautaye.
