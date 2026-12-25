Ek lab robot ke paas `m` slots wali tray hai, slots ke number `0, 1, ..., m - 1` hain. Har slot me theek ek bead hai, aur har bead `k` rangon me se kisi ek rang ki hai.

Tray me ek button hai. Use dabane par saari beads ek hi pal me hilti hain: slot `x` ki bead slot `(g · x) mod m` me jaati hai. `g` aur `m` ka `1` ke alawa koi common divisor nahi hai, isliye har baar button dabane ke baad bhi har slot me theek ek bead hoti hai.

**Pattern** batata hai ki har slot me kaun sa rang hai. Do patterns **alike** hain agar ek se shuru karke button ko kuch baar (zero ya zyada) dabane par doosra ban sakta hai.

**Zyada se zyada kitne patterns chun sakte ho ki unme koi do alike na hon?** Har rang ki jitni chaaho utni beads le sakte ho, aur pattern me saare rang hona zaroori nahi. Jawab modulo `10^9 + 7` do.

Function `countPatterns(m, g, k)` likho (Python aur C me: `count_patterns`) jo ye ginti lautaye.
