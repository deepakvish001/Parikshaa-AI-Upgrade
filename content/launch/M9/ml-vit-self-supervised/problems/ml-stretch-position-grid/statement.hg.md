Seekhe hue position embeddings ke grid ko bilinear interpolation se naye grid size par le jao.

`table` mein class token ki ek row (row 0), phir `gh` × `gw` grid ki har tile ki `D` numbers wali ek position hai. Naya grid `nh` × `nw` hai.

Dono grids same photo dhakte hain, har position apni tile ke **centre** par. Nayi row `i` (0 se) ka centre, purani rows mein, hai

$$u = \left(i + \frac{1}{2}\right) \cdot \frac{gh}{nh} - \frac{1}{2}$$

0 se neeche ki value 0, aur `gh - 1` se upar ki `gh - 1` ban jaati hai. Naye column `j` ke liye `v` `gw`, `nw` se waise hi. `(u, v)` par nayi position aas paas ki chaar purani positions ko milati hai.

$a$ = `u` neeche round, $f = u - a$, $b$ = `v` neeche round, $g = v - b$ lekar:

$$new = (1-f)(1-g) \cdot P_{a,b} + (1-f) \, g \cdot P_{a,b+1} + f (1-g) \cdot P_{a+1,b} + f g \cdot P_{a+1,b+1}$$

Grid ke bahar ki row ya column ka share 0 hai. `D` numbers mein se har ek alag milta hai. Chhota karte waqt bhi yahi rule, extra smoothing nahi.

**`stretch_positions(table, old, new)` likho.** `table` `(1 + gh * gw, D)` hai, tiles row by row, left se right. `old` `(gh, gw)`, `new` `(nh, nw)` hai. Usi order mein `(1 + nh * nw, D)` return karo, row 0 waisi hi.
