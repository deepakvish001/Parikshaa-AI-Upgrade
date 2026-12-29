`n` banks hain, `1` se `n`, aur `m` one-way links; link `i`, `from[i]` se `to[i]` jaata hai aur zyada se zyada `limit[i]` rupaye le jaata hai. **Bank `1` se bank `n` tak sabse bada amount batao jo bhej sakte ho, aur us amount wale route ke sabse kam links.**

- Transfer toot nahi sakta, isliye **route ka har link poora amount le jaaye**.
- Route me **zyada se zyada `k` links** ho sakte hain.
- Tum **apne route ke ek link** ki limit `b` rupaye badha sakte ho, ya ye boost use hi mat karo.

`k` links tak ka koi route `1` se `n` tak nahi hai to jawab `-1` hai.

Function `largestTransfer(n, k, b, from, to, limit)` likho (Python aur C me: `largest_transfer`) jo amount aur links lautaye.
