Ek coal mine me `n` chambers hain. `i = 2, ..., n` ke liye ek tunnel chamber `i` ko chamber `p_i` se jodti hai, isliye chambers ek tree banate hain. Kuch chambers me gas leak hoti hai: `g_i` us gas ka type hai jo chamber `i` me leak hoti hai, aur `g_i = 0` matlab wahan koi gas leak nahi hoti.

Gas har khuli tunnel se failti hai, jitni door ja sake. Do **alag** type ki gases ek hi chamber me kabhi nahi pahunchni chahiye. Ek hi type kai chambers me leak ho sakti hai aur aapas me mil sakti hai.

Tum koi bhi tunnels seal kar sakte ho. `i` aur `p_i` ke beech ki tunnel seal karne me `w_i` rupaye lagte hain, aur phir usse koi gas nahi guzarti.

**Wo sabse kam total kharch nikalo jisse har do alag gases alag rahein.**

Function `leastSealing(n, up, w, gas)` likho (Python aur C me: `least_sealing`) jo ye kharch lautaye.
