Hostel me `n` rooms hain. Room `i` ka ek score `value[i]` hai, jo negative bhi ho sakta hai. `m` **buddy links** hain, har link do alag rooms ko jodta hai. Zaroori nahi ki saare rooms aapas me (seedha ya doosre rooms se hokar) jude hon.

Warden ye **move** kitni bhi baar kar sakta hai: ek buddy link aur koi bhi poora number `k` (negative bhi) chuno, phir us link ke **dono** rooms ke score me `k` jodo.

Warden chahta hai ki har score `0` ho jaaye. Zaroorat ho to wo pehle do alag rooms ke beech **ek** naya link bana sakta hai.

**Kam se kam kitne naye links, `0` ya `1`, se saare score `0` ho sakte hain, ye batao.** Agar ek naya link bhi kaafi na ho, to jawab `-1` hai.

Function `oneLink(n, value, edges)` likho (Python aur C me: `one_link`). `value` me index `0` room `1` hai. `edges` me `1` se `n` tak ke room numbers ke pairs hain (C me do arrays `a`, `b` aur unki lambai `m`).
