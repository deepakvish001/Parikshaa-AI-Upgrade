`n` rooms hain; room `i` ka score `value[i]` hai, jo negative bhi ho sakta hai. `m` **buddy links** hain, har ek do alag rooms ko jodta hai; zaroori nahi ki saare rooms aapas me jude hon. **Move** me ek link aur koi bhi poora number `k` (negative bhi) chuno, aur us link ke **dono** rooms ke score me `k` jodo. Moves jitne chaho.

Tum pehle do alag rooms ke beech **ek** naya link bana sakte ho.

**Kam se kam kitne naye links, `0` ya `1`, se saare scores `0` ho sakte hain, batao.** Ek naya link bhi kaafi na ho to jawab `-1` hai.

Function `oneLink(n, value, edges)` likho (Python aur C me: `one_link`). `value` me index `0` room `1` hai. `edges` me `1` se `n` tak ke room numbers ke pairs hain (C me do arrays `a`, `b` aur unki lambai `m`).
