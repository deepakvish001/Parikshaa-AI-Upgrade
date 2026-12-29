Tree ki tunnels sabse kam total kharch me aise seal karo ki do alag types ki gas kabhi ek hi chamber me na pahunche.

- `n` chambers hain. `i = 2, ..., n` ke liye ek tunnel chamber `i` ko chamber `p_i` se jodti hai, to wo ek tree banate hain.
- `g_i` us gas ka type hai jo chamber `i` me leak hoti hai; `g_i = 0` matlab wahan koi gas leak nahi hoti.
- Gas har khuli tunnel se failti hai, jitni door ja sake.
- Do **alag** types ek hi chamber me kabhi nahi pahunchne chahiye. Ek hi type kai chambers me leak ho sakta hai aur aapas me mil sakta hai.
- Tum koi bhi tunnels seal kar sakte ho. `i` aur `p_i` ke beech ki tunnel seal karne me `w_i` rupaye lagte hain, aur phir usse koi gas nahi guzarti.

**Wo sabse kam total kharch lautao jisse har do alag gases alag rahein.**

`leastSealing(n, up, w, gas)` likho (Python aur C me: `least_sealing`) jo ye kharch lautaye.
