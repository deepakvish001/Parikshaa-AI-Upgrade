Ek stage crew ko play se pehle stage ka floor dhakna hai. Floor `h` rows aur `w` columns ka grid hai. Kuch cells me pakka pillar hai, unhe cover nahi chahiye. Baaki har cell theek ek baar dhaka jaana chahiye.

Crew ke paas do tarah ke cover hain. Ek **mat** do aise free cells dhakta hai jinki ek side common ho, aur ye muft hai. Ek **patch** ek free cell dhakta hai, aur cell `(i, j)` par patch ka kharcha `cost[i][j]` rupaye hai. Mats aur patches kaafi hain. Pillar wale cell me `cost[i][j] = -1` hai, aur us par kuch nahi rakh sakte.

**Saare free cells dhakne ka sabse kam total kharcha batao.**

Function `cheapestCover(h, w, cost)` likho (Python aur C me: `cheapest_cover`) jo ye kharcha lautaye.
