`n` dandiyan ek line me khadi hain; dandi `i` ki unchai `h[i]` hai. `q` sawaalon me se har ek ke liye dandiyan `l` se `r` ke beech mumkin seedhe taar gino, aur unki lambaiyan jodo.

- Seedha taar dandi `i < j` ko tabhi jod sakta hai jab **beech ki har dandi dono se strictly chhoti** ho. Padosi dandiyan hamesha jud sakti hain.
- Sawaal me sirf dandiyan `l` se `r` tak rehti hain.
- Taar ki lambai `j - i` hai.

**Kitne alag taar ho sakte hain, aur unki lambaiyon ka sum kya hai?**

Sawaal chhupe hue hain. Maan lo `last` pichhle answer ka lambaiyon wala sum hai (pehle sawaal se pehle `0`). Sawaal me `x` aur `y` milte hain. `l = (x + last) mod n + 1` aur `r = (y + last) mod n + 1` nikalo. Agar `l > r` ho to dono ko swap karo.

Function `wireQueries(h, asks)` likho (Python aur C me: `wire_queries`) jo har sawaal ke dono numbers kram me lautaye.
