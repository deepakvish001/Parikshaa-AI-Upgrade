Ek gol mine shaft ki deewar `n` steel panels ki bani hai. Shaft ke chaaron taraf ghoomne par panel `1` ke baad panel `2` aata hai, aur aise hi aage, aur panel `n` ke baad phir panel `1`. Har panel me `m` heights par drill kar sakte hain, `1, 2, ..., m`. Panel `i` me height `h` par hole karne ka kharcha `cost[i][h]` hai.

Ek alarm cable ko shaft ke chaaron taraf ek baar, band ring ki tarah jaana hai. **Use har panel me theek ek hole chahiye.** Ek ke baad ek aane wale do panels ke beech cable ek seam paar karti hai. Agar seam `i` ke dono taraf ke holes heights `x` aur `y` par hain, to wahan cable ka kharcha `bend[i] · |x - y|` hai. Seam `i` panel `i` aur panel `i + 1` ke beech hai, aur seam `n` panel `n` aur panel `1` ke beech hai.

**Holes aur cable ka sabse kam total kharcha nikaalo.**

Function `cheapestRing(n, m, bend, cost)` likho (Python aur C me: `cheapest_ring`) jo ye number lautaye.
