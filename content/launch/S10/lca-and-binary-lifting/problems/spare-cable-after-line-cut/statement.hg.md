Har plan ke liye badli hui grid me `u` se `v` ki taraf `k` lines chalne ke baad wala pole nikaalo.

`n` poles ek tree hain. Pole `1` substation par hai, aur har doosre pole `i` ki ek line pole `parent[i]` tak hai.

Plan me pole `x` aur `parent[x]` ke beech ki line hataayi jaati hai, aur poles `a` aur `b` ke beech ek spare cable jodi jaati hai. `u` se `v` ki walk bina pole dohraaye wale raaste par hoti hai.

**Theek `k` lines ke baad wala pole print karo.** Agar badli grid me `u` se `v` koi raasta nahi, ya raaste me `k` se kam lines hain, to `-1` print karo.

Har plan alag hai: agle se pehle grid pehle jaisi ho jaati hai. Spare cable ek line ginti hai.

Function `poleAfter(n, parent, plans)` likho (Python aur C me: `pole_after`) jo har plan ka ek number lautaye.
