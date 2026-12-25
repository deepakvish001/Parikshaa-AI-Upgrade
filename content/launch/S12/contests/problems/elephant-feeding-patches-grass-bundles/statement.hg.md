Ek elephant camp me khana khilane ki zameen `R` rows aur `C` columns ke patches ki grid me bati hai. Rangers **har** patch par ghaas ke kuch gatthar rakhte hain: `0` se `K` tak koi bhi poora number.

Row `i` aur column `j` wale patch par `x` gatthar rakhne ka kharcha `cost[i][j][x]` hai. Ye kharche kisi niyam par nahi chalte: zyada gatthar saste bhi ho sakte hain.

Do patches jinki ek side judi hai, unke beech khada haathi dono se khata hai, aur use kul theek `T` gatthar chahiye. Aise har patch pair par, jinme `a` aur `b` gatthar hain, rangers `W * |a + b - T|` aur dete hain.

**Har patch ke gatthar aise chuno ki kul kharcha sabse kam ho, aur wo kharcha batao.**

Function `minCost(R, C, K, T, W, cost)` likho (Python aur C me: `min_cost`). Isme `cost[p]` patch `p` ke `K + 1` kharchon ki list hai, aur patches `0` se row by row number hain.
