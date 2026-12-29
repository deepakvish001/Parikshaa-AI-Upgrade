Line me `n` kyaariyan hain, `0` se `n-1`; kyaari `i` me `f[i]` unit paani hai. Sprinkler bar `m` kyaari chauda hai, tay pattern `g[0..m-1]` ke saath. Use start kyaari `s` (`0` se `n-m`) par strength `x` se **ek baar** chalane par har kyaari `s+j`, `j < m`, se `x·g[j]` unit kam hote hain. Saari values **modulo** `p = 998244353` hain, to strength `0` se `p-1` tak koi bhi number hai.

Har start kyaari ke liye ek strength chunni hai taaki **pehli `L` kyaariyan** aur **aakhri `n-m+1-L` kyaariyan** theek `0` ho jaayein.

**Baaki `m-1` kyaariyon, `L` se `L+m-2`, me kya bachta hai batao.** `g[0]` aur `g[m-1]` `0` nahi hain, to jawab hamesha hota hai aur ek hi.

Function `leftOver(f, g, L)` likho (Python me: `left_over`) jo ye `m-1` values lautaye. C me `left_over(n, m, L, f, g, out)` `out` bharta hai.
