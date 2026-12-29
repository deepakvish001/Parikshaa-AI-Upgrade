Ek floor `h` rows aur `w` columns ka grid hai. Kuch cells me pillar hai, unhe cover nahi chahiye. Baaki har cell theek ek baar dhaka jaana chahiye.

Do tarah ke cover hain, jitne chahiye utne:

- **mat** do aise free cells dhakta hai jinki ek side common ho, aur ye muft hai;
- **patch** ek free cell dhakta hai, aur cell `(i, j)` par patch ka kharcha `cost[i][j]` rupaye hai.

Pillar wale cell me `cost[i][j] = -1` hai, aur us par kuch nahi rakh sakte.

**Saare free cells dhakne ka sabse kam total kharcha batao.**

Function `cheapestCover(h, w, cost)` likho (Python aur C me: `cheapest_cover`) jo ye kharcha lautaye.
