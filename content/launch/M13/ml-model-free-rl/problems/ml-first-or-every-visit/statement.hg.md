Record hui walks se har stall ki value do tareekon se estimate karo: first-visit aur every-visit Monte Carlo.

**`visit_values(walks, S, gamma)` likho.** `walks` pairs `(stalls, coins)` ki list hai, barabar lambai ke do arrays: har stop ka stall aur **us stop par** jeete coins (haar negative). Stalls 0 se `S - 1` hain. Bachcha stall par dobara aa sakta hai ya lagaatar do stop ruk sakta hai; har stop alag gina jaata hai.

Stop $i$ ka **return** wahan se walk ke aakhir tak ki jeet hai:

$$G_i = r_i + \gamma \, r_{i+1} + \gamma^2 \, r_{i+2} + \dots$$

Stall ki value returns ka seedha average hai:

- **First visit:** har walk se sirf us stall ke pehle stop ka return.
- **Every visit:** saari walks ke us stall ke saare stops ke returns, ek hi average mein.

**Length `S` ke do arrays return karo**: first-visit values aur every-visit values. Jis stall par koi nahi gaya uski dono mein 0. Jo walk us stall tak pahunchi hi nahi, wo uske baare mein kuch nahi kehti.
