Gaon ke grid me `n` poles hain. Pole `1` substation par hai, aur baaki har pole `i` se ek line pole `parent[i]` tak jaati hai. To kisi bhi do poles ke beech theek ek hi raasta hai.

Crew repairs ka plan kagaz par banata hai. Ek plan me pole `x` aur `parent[x]` ke beech ki line hata di jaati hai, aur poles `a` aur `b` ke beech ek spare cable jodi jaati hai. Phir ek inspector badle hue grid ki lines par pole `u` se pole `v` ki taraf chalta hai, us raaste se jisme koi pole dobara nahi aata.

**Har plan ke liye wo pole print karo jahan inspector theek `k` lines chalne ke baad khada hai.** `-1` print karo agar badle hue grid me `u` se `v` tak koi raasta nahi hai, ya us raaste me `k` se kam lines hain.

Har plan alag hai: agle plan se pehle grid waisa hi ho jaata hai jaisa tha. Spare cable ek line gini jaati hai.

Function `poleAfter(n, parent, plans)` likho (Python aur C me: `pole_after`) jo har plan ke liye ek number lautaye.
