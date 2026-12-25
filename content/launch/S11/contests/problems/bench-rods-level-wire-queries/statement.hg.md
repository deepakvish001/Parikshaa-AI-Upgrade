Ek sunar ki bench par `n` dandiyan ek line me khadi hain. Dandi `i` ki unchai `h[i]` hai.

Wo dandi `i < j` ke beech seedha taar tabhi taan sakta hai jab **beech ki har dandi dono se strictly chhoti** ho. Padosi dandiyan hamesha jud sakti hain.

Wo `q` sawaal poochta hai. Har sawaal me bench par sirf dandiyan `l` se `r` tak rehti hain. **Unke beech kitne alag taar ho sakte hain, aur unki lambaiyon ka sum kya hai?** Taar ki lambai `j - i` hai.

Sawaal chhupe hue hain. Maan lo `last` pichhle answer ka lambaiyon wala sum hai (pehle sawaal se pehle `0`). Sawaal me `x` aur `y` milte hain. `l = (x + last) mod n + 1` aur `r = (y + last) mod n + 1` nikalo. Agar `l > r` ho to dono ko swap karo.

Function `wireQueries(h, asks)` likho (Python aur C me: `wire_queries`) jo har sawaal ke dono numbers kram me lautaye.
