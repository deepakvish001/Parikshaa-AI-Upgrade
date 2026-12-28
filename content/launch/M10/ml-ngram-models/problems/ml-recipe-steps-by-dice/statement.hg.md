Ek cooking app ne gin liya hai ki uske recipe steps mein kis shabd ke baad kaunsa shabd aata hai. Ab wo khud naye steps likhna chahti hai: har agla shabd paase se chuna jaata hai, aur jo shabd zyada aaye the wo zyada chune jaate hain.

`counts` whole numbers ki table hai, shape `(V + 1, V + 1)`. Rows `0` se `V - 1` shabd hain aur row `V` step ki shuruaat hai. Columns `0` se `V - 1` agla shabd hain aur column `V` step ka ant hai. `dice` ki shape `(n, L)` hai: row `i` mein step `i` ke paase hain, har ek number $u$ jahan $0 \le u < 1$.

Step `i` aise likho. Row `V` se shuru karo. `s = 0, 1, ..., L - 1` ke liye:

1. Maan lo $T$ us row ka sum hai jismein tum ho. Agar $T = 0$ hai, to step yahin khatam.
2. $u$ = `dice[i, s]` lo. Row ke counts baayein se jodte jao. **Pehla** column $j$ chuno jiska running sum $u \cdot T$ se **bada** ho:

$$c_0 + c_1 + \dots + c_j > u \cdot T$$

3. Agar $j$ `V` hai, to step khatam. Nahi to shabd $j$ jagah `s` par likho, aur row $j$ mein jao.

**`roll_steps(counts, dice)` likho.** `(n, L)` shape ka int array return karo jismein likhe gaye shabd hon. Step ke ant ke baad har jagah `-1` ho. Ek step mein zyada se zyada `L` shabd hote hain. Ant ke baad bache paase kisi aur step mein kaam nahi aate. Har $u$ $1/256$ ka multiple hai, isliye $u \cdot T$ mein koi rounding error nahi hai.

Function ke aas paas ka program cases padhta hai aur rows print karta hai.
