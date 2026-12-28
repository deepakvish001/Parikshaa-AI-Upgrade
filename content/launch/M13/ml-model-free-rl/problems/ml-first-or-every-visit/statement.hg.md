School fair mein har bachcha ek stall se doosre stall jaata hai. Ek walk do rows mein likhi jaati hai: har stop par kaunsa stall tha, aur **usi stop par** kitne coins mile (haar negative hai). Bachcha kisi stall par wapas aa sakta hai, ya lagataar do stops wahin reh sakta hai: har stop alag gina jaata hai.

Stop $i$ ka **return** wo hai jo bachcha wahan se walk ke ant tak jeetta hai. $k$ stops baad mile coins $\gamma^k$ guna gine jaate hain:

$$G_i = r_i + \gamma \, r_{i+1} + \gamma^2 \, r_{i+2} + \dots$$

Stall ki value returns ka average hai. Kaunse returns lene hain, iske do tareeke hain:

- **First visit:** har walk se us stall ke sirf pehle stop ka return.
- **Every visit:** saari walks se us stall ke saare stops ke returns, ek seedhe average mein.

**`visit_values(walks, S, gamma)` likho.** `walks` pairs `(stalls, coins)` ki list hai, dono arrays barabar lambe hain. Stalls 0 se `S - 1` tak numbered hain. Length `S` ke do arrays return karo: first-visit values aur every-visit values. Jis stall par koi nahi gaya, uski value dono mein 0 hai. Jo walk kisi stall tak pahunchi hi nahi, wo us stall ke baare mein kuch nahi kehti.
