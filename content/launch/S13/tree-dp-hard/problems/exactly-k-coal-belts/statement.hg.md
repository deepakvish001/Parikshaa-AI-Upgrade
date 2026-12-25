Ek coal mine me `n` chambers hain. `i = 2, ..., n` ke liye tunnel `i` chamber `i` ko chamber `p_i` se jodti hai, to chambers ek tree banate hain.

Mine ne `K` coal belts kharide hain. Contract kehta hai ki **saare `K` belts kaam par lagne chahiye**, har ek apni alag tunnel me. Ek tunnel me zyada se zyada ek belt aata hai. Tunnel `i` ka belt din me `w_i` tonne le jaata hai.

Belt apni tunnel ke **dono** siron se bijli leta hai: wo chamber `i` ka ek socket aur chamber `p_i` ka ek socket leta hai. Chamber `v` me sirf `b_v` sockets hain, isliye use zyada se zyada `b_v` belts chhoo sakte hain.

**`K` tunnels aise chuno ki belts din me zyada se zyada tonne le jaayein.** Agar theek `K` belts lagane ka koi tareeka nahi, to jawab `-1` hai.

Function `mostCoal(n, K, up, sockets, tonnes)` likho (Python aur C me: `most_coal`) jo jawab lautaye.
