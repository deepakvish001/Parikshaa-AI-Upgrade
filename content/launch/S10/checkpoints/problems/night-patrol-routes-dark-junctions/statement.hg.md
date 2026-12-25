Raat ko ek patrol car airfield ki service roads par ghoomti hai. `n` junctions aur `m` **one-way** roads hain. Koi road junction se wapas usi junction par bhi ja sakti hai.

Car minute `0` par junction `1` se shuru karti hai. **Har** minute wo apne junction se nikalne wali theek ek road chalti hai aur ek minute baad pahunchti hai. Wo kabhi rukti nahi.

Kuch junctions ki lights akele akele minutes ke liye band hoti hain. Tumhe `k` pairs `t x` milte hain: minute `t` par junction `x` andhera hai, aur us minute par car `x` par **nahi** honi chahiye. Baaki har minute `x` use ho sakta hai.

**Gino ki car minute `0` se minute `T` tak kitne alag routes chala sakti hai.** Route un junctions ka sequence hai jahan car minutes `0, 1, ..., T` par hoti hai; wo kisi bhi junction par khatam ho sakta hai. Ginti modulo `10^9 + 7` me do.

Function `countRoutes(n, roads, dark, T)` likho (Python aur C me: `count_routes`) jo ye ginti lautaye.
