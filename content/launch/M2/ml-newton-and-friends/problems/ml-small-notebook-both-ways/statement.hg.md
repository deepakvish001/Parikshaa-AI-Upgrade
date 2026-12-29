Zyada se zyada `m` curvature pairs rakho aur unse bani BFGS matrix se do sawaalon ka jawab do.

Har move ke baad ek pair milta hai: $s$, jagah ka badlav, aur $y$, slope ka badlav (dono lambai `d`). Pair tabhi **rakha** jaata hai jab $s^\top y > 0.1 \, \|s\| \, \|y\|$; warna notebook jaisi thi waisi. Rakhe pair se wo `m` se lambi ho to sabse purana hatao.

Notebook ek `d` × `d` table $H$ hai. Khaali ho to identity. Warna sabse naye pair se shuru karo:

$$H_0 = \frac{s^\top y}{y^\top y} \, I$$

phir saare pairs sabse purane se naye tak lagao:

$$H \leftarrow V H V^\top + \frac{s s^\top}{s^\top y}, \qquad V = I - \frac{s y^\top}{s^\top y}$$

"Which way?" slope $g$ deta hai aur $-H g$ chahta hai. "What bend?" move $v$ deta hai aur $H u = v$ wala $u$ chahta hai.

**Class `Notebook(d, m)` likho** jiske methods `add(s, y)` (kuch return nahi), `which_way(g)` aur `what_bend(v)` (har ek **shape `(d,)` ka float array return karta hai**).

Saare arguments shape `(d,)` ke float arrays hain; unhe mat badalna. `d` 20000 tak jaata hai, jahan poori table 3.2 GB leti hai; judge 256 MB deta hai.
