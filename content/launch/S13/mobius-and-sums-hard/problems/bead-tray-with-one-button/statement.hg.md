**Aise zyada se zyada kitne patterns ho sakte hain jinme koi do alike na hon, modulo `10^9 + 7`.** Tray me `m` slots `0, 1, ..., m - 1` hain, har ek me `k` rangon me se ek bead.

Button dabane par slot `x` ki bead ek saath slot `(g · x) mod m` me jaati hai. `g` aur `m` ka `1` ke alawa common divisor nahi, to har slot me phir ek hi bead.

**Pattern** batata hai kis slot me kaun sa rang. Do patterns **alike** hain agar button kuch baar (zero ya zyada) dabakar ek se doosra ban sake.

Har rang ki jitni beads chaho, aur saare rang hona zaroori nahi.

`countPatterns(m, g, k)` likho (Python aur C me: `count_patterns`) jo ye ginti lautaye.
