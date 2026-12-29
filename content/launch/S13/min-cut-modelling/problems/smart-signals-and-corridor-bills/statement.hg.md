**`n` signals me se har ek ko timer ya smart banao taaki signal kharch aur corridor bills ka total sabse kam ho.** Signal `i` timer ke roop me `t_i` aur smart ke roop me `s_i` ka.

`q` corridors hain, har ek `z` alag signals ki list; ek signal kai me ho sakta hai. Bill sirf is par depend karta hai ki **kitne** signals smart hain: price list `g_0, g_1, ..., g_z` me `k` smart ka bill `g_k`.

Har price list me `1 ≤ k < z` ke liye `g_(k+1) - g_k ≤ g_k - g_(k-1)`: har agla smart signal bill ko pichhle se zyada nahi badalta. To bill pehle badh kar phir ghat sakta hai.

`cheapestSetup(n, timer, smart, corridors)` likho (Python aur C me: `cheapest_setup`) jo ye sabse chhota total lautaye.
