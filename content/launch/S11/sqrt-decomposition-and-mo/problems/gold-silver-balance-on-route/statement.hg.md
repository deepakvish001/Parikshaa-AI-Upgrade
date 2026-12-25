Ek coin museum me `n` rooms hain. Room `1` entrance hai, aur baaki har room `i` ek door se apne parent room `parent[i]` se juda hai, isliye kisi bhi do rooms ke beech theek ek hi raasta hai. Har room me ek coin hai, jiska saal `year[i]` aur metal `metal[i]` hai, jo `G` (gold) ya `S` (silver) hai.

Ek visitor room `u` se room `v` tak raaste par chalta hai aur us par ke har room ka coin dekhta hai, `u` aur `v` samet.

Raaste par koi saal **balance** me tab hota hai jab visitor us saal ka kam se kam ek coin dekhe, aur us saal ke gold coins utne hi hon jitne silver.

**Har `q` raaste ke liye balance wale saalon ki ginti batao.**

Function `balancedYears(parent, year, metal, routes)` likho (Python aur C me: `balanced_years`) jo jawab kram me lautaye.
