**`R` by `C` grid ke har patch ke liye ghaas ke gatthar ki ginti aise chuno ki kul kharcha sabse kam ho. Wo kharcha batao.**

- **Har** patch par `0` se `K` tak poore number ke gatthar rakhe jaate hain.
- Row `i` aur column `j` wale patch par `x` gatthar rakhne ka kharcha `cost[i][j][x]` hai. Ye kharche kisi niyam par nahi chalte: zyada gatthar saste bhi ho sakte hain.
- Har aise patch pair ke liye jinki side judi hai, `a` aur `b` gatthar ke saath, `W * |a + b - T|` aur dena padta hai.

Function `minCost(R, C, K, T, W, cost)` likho (Python aur C me: `min_cost`). Isme `cost[p]` patch `p` ke `K + 1` kharchon ki list hai, aur patches `0` se row by row number hain.
