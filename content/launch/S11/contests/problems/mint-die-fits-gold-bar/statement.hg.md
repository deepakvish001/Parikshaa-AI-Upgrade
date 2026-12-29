Sone ki patti ki `n` points par heights `t_i` hain; height `0` matlab padhi nahi ja sakti. Die me `m` points hain jinki heights `p_j` hain; height `0` matlab wo point kata hua hai aur kisi cheez ko nahi chhoota.

Die position `i` par **fit** hota hai agar wo point `i` se shuru hokar poora patti par aaye, aur koi ek poora number `c` ho jisse har us `j` ke liye `t_(i+j-1) - p_j = c` ho jahan `p_j` aur `t_(i+j-1)` dono `0` nahi hain. `c` negative ho sakta hai, aur alag positions par alag ho sakta hai. Agar kisi `j` par dono heights non-zero nahi, to die wahan fit hota hai.

**Har wo position batao jahan die fit hota hai.**

Function `fitPositions(bar, die)` likho (Python aur C me: `fit_positions`) jo ye positions, 1 se ginkar, badhte kram me lautaye.
