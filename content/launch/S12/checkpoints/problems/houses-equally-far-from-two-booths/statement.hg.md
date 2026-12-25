Ek gaon gharon ka grid hai: har point `(x, y)` par ek ghar hai, jahan `0 ≤ x ≤ w` aur `0 ≤ y ≤ h` integers hain. Do polling booth do alag gharon par hain, `(ax, ay)` aur `(bx, by)`.

Voter sirf grid ki galiyon par chalta hai, to `(x, y)` se `(p, q)` tak ka raasta `|x - p| + |y - q|` lamba hai. Ghar **tied** hai agar pehle booth tak ka raasta doosre booth tak ke raaste jitna hi lamba hai.

**Tied ghar gino.** Tumhe `t` gaon ke jawab dene hain.

Function `tiedHouses(w, h, ax, ay, bx, by)` likho (Python aur C me: `tied_houses`) jo ek gaon ki ginti lautaye.
