Shahi taksal me sone ki ek lambi patti hai, jise line me `n` points par naapa gaya hai: point `i` par height `t_i` hai. Kuch points itne ghise hain ki padhe nahi jaate, unki height `0` likhi hai.

Ek **die** (dhaatu ka thappa) me line me `m` points hain jinki heights `p_j` hain. Die par height `0` ka matlab wo point kata hua hai, wo kisi cheez ko nahi chhoota.

Die position `i` par **fit** hota hai agar wo point `i` se shuru hokar poora patti par aaye, aur koi ek poora number `c` ho jisse har us `j` ke liye `t_(i+j-1) - p_j = c` ho jahan `p_j` aur `t_(i+j-1)` dono `0` nahi hain. Number `c` press ki gehraai hai. Ye negative ho sakta hai, aur alag positions par alag ho sakta hai. Agar kisi `j` par dono heights non-zero nahi, to die wahan fit hota hai.

**Har wo position batao jahan die fit hota hai.**

Function `fitPositions(bar, die)` likho (Python aur C me: `fit_positions`) jo ye positions, 1 se ginkar, badhte kram me lautaye.
