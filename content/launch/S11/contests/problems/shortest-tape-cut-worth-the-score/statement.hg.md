Space agency ek purane probe ka telemetry ek lambi tape par rakhti hai. Tape lowercase letters ki string `tape` hai. Scientists ke paas `m` **signatures** ki list hai, sab alag. Signature `i` ek lowercase word `w[i]` hai jiski value `v[i]` hai.

**Cut** tape ka ek contiguous tukda hai. Cut ki **worth** aise ginte hain: har signature ki value utni baar jodo jitni jagah par wo poori tarah cut ke andar aati hai. Jagahein overlap ho sakti hain, aur alag signatures bhi overlap ho sakte hain.

Archive ko aisa cut chahiye jiski worth **kam se kam** `K` ho.

**Sabse chhota aisa cut batao. Agar kai hain, to sabse pehle shuru hone wala lo.**

Function `shortestCut(w, v, K, tape)` likho (Python aur C me: `shortest_cut`) jo cut ki length aur uska 1-based start lautaye.
