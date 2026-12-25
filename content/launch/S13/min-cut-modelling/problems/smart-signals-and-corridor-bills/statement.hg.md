Ek sheher me `n` traffic signals hain. Har signal ya to **timer** signal banega ya **smart** signal. Signal `i` ka kharch timer ke roop me `t_i` aur smart ke roop me `s_i` hai.

Saath me `q` corridors bhi hain. Corridor `z` alag signals ki list hai, aur ek signal kai corridors me ho sakta hai. Maintenance company har corridor ka ek bill bhejti hai. Bill sirf is par depend karta hai ki uske **kitne** signals smart hain: price list `g_0, g_1, ..., g_z` batati hai ki `k` smart signals ka bill `g_k` hai.

Company har price list ke baare me ek vaada karti hai: har agla smart signal bill ko pichhle wale se zyada nahi badhata, yaani `1 ≤ k < z` ke liye `g_(k+1) - g_k ≤ g_k - g_(k-1)`. To bill pehle badh sakta hai aur phir ghat sakta hai.

**Har signal ke liye timer ya smart chuno, taaki signals ke saare kharch aur corridors ke saare bill milakar sabse kam hon.**

Function `cheapestSetup(n, timer, smart, corridors)` likho (Python aur C me: `cheapest_setup`) jo ye sabse chhota total lautaye.
