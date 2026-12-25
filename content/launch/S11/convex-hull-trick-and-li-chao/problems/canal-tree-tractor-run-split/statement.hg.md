Ek nahar junction `1` (headworks) se shuru hoti hai aur ped ki tarah `n` junctions me baant-ti jaati hai. Junction `i > 1` ko paani junction `parent[i]` se milta hai, aur `parent[i] < i` hai. Har junction ki gaad nikaalni hai.

Kaam **runs** me baanta jaata hai. Ek run kisi junction `v` (uska top) se shuru hota hai aur **neeche ki taraf** chalta hai, har baar kisi ek branch me, jab tak wo junction `u` (uska bottom) par ruk na jaaye. Run raaste ke har junction ko cover karta hai, dono sire milakar, aur `u` khud `v` bhi ho sakta hai. Run nahar khatam hone se pehle bhi ruk sakta hai. **Har junction theek ek run me hona chahiye.**

Top wala nahar gate tay karta hai ki tractor kitni der kaam karega: `w[v]` ghante. Tractor bottom ke shed se aata hai, jo `g[u]` fee aur har ghante ke `s[u]` rupaye leta hai. To ek run ka kharch

`g[u] + s[u] * w[v]`

**Poori nahar saaf karne ka sabse kam kul kharch batao.**

Function `desiltCost(n, parent, w, s, g)` likho (Python aur C me: `desilt_cost`) jo ye lautaye. Arrays 1 se indexed hain: `parent[i]`, `i ≥ 2` ke liye diya hai.
