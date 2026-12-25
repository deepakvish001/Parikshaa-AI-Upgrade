Nashik ke ek farm me `n` kyaariyon ki ek line hai, number `0` se `n-1`. Kyaari `i` me `f[i]` unit extra paani hai. Sprinkler bar `m` kyaari chauda hai aur uska ek tay pattern `g[0..m-1]` hai. Jab use start kyaari `s` (`0` se `n-m`) par strength `x` ke saath **ek baar** chalate hain, to har kyaari `s+j` se `x·g[j]` unit kam hote hain, saare `j < m` ke liye. Saari values **modulo** `p = 998244353` rakhi jaati hain (`p` se divide karne ke baad ka remainder), isliye strength `0` se `p-1` tak koi bhi number ho sakti hai.

Kisaan har start kyaari ke liye ek strength chunta hai. In strengths se **pehli `L` kyaariyan** aur **aakhri `n-m+1-L` kyaariyan** theek `0` ho jaani chahiye.

**Baaki `m-1` kyaariyon, yaani `L` se `L+m-2`, me kya bachta hai wo batao.** `g[0]` aur `g[m-1]` `0` nahi hain, isliye jawab hamesha hota hai aur ek hi hota hai.

Function `leftOver(f, g, L)` likho (Python me: `left_over`) jo ye `m-1` values lautaye. C me `left_over(n, m, L, f, g, out)` `out` bharta hai.
