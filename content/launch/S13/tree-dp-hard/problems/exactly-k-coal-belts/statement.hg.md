Tree ki theek `K` tunnels coal belts ke liye aise chuno ki belts din me sabse zyada tonne le jaayein.

- `n` chambers hain. `i = 2, ..., n` ke liye tunnel `i` chamber `i` ko chamber `p_i` se jodti hai, to wo ek tree banate hain.
- **Saare `K` belts lagne chahiye**, har ek alag tunnel me. Ek tunnel me zyada se zyada ek belt aata hai.
- Tunnel `i` ka belt din me `w_i` tonne le jaata hai.
- Belt apni tunnel ke **dono** siron par ek ek socket leta hai: ek chamber `i` ka aur ek chamber `p_i` ka.
- Chamber `v` me sirf `b_v` sockets hain, to use zyada se zyada `b_v` belts chhoo sakte hain.

**Din ka sabse bada total tonne lautao.** Agar theek `K` belts lagane ka koi tareeka nahi, to jawab `-1` hai.

`mostCoal(n, K, up, sockets, tonnes)` likho (Python aur C me: `most_coal`) jo jawab lautaye.
