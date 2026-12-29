Ek nahar junction `1` se shuru hoti hai aur tree ki tarah `n` junctions me baant-ti hai. Junction `i > 1` ko paani `parent[i]` se milta hai, aur `parent[i] < i` hai.

Kaam **runs** me baanta jaata hai. Run junction `v` (top) se shuru hota hai aur **neeche ki taraf** chalta hai, har baar kisi ek branch me, jab tak junction `u` (bottom) par ruk na jaaye; `u` khud `v` bhi ho sakta hai. Wo raaste ke har junction ko cover karta hai, dono sire milakar, aur nahar khatam hone se pehle bhi ruk sakta hai. **Har junction theek ek run me hona chahiye.**

Ek run ka kharch `g[u] + s[u] * w[v]` hai: `w[v]` top ke ghante, `g[u]` bottom ki fee aur `s[u]` bottom ke har ghante ke rupaye.

`g[u] + s[u] * w[v]`

**Poori nahar saaf karne ka sabse kam kul kharch batao.**

Function `desiltCost(n, parent, w, s, g)` likho (Python aur C me: `desilt_cost`) jo ye lautaye. Arrays 1 se indexed hain: `parent[i]`, `i ≥ 2` ke liye diya hai.
