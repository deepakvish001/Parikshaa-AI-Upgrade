Ek traffic camera ka lens chauda hai, aur seedha kerb uski picture mein teda dikhta hai. Dekhe hue pixels ko wahan wapas le jao jahan perfect lens unhe rakhta.

`camera` mein `fx, fy, cx, cy` hain. Pixel $(u, v)$ aur uske lens coordinates $(x, y)$ ka rishta hai $u = f_x x + c_x$ aur $v = f_y y + c_y$.

`lens` mein `k1, k2, p1, p2, k3` hain, **isi order mein**. Lens asli point $(x, y)$ ko mude hue point $(x_b, y_b)$ par le jaata hai. $r^2 = x^2 + y^2$ ke saath:

$$g = 1 + k_1 r^2 + k_2 r^4 + k_3 r^6$$

$$d_x = 2 p_1 x y + p_2 (r^2 + 2x^2), \quad d_y = p_1 (r^2 + 2y^2) + 2 p_2 x y$$

$$x_b = g\,x + d_x, \quad y_b = g\,y + d_y$$

Wapas aane ka koi formula nahi hai, isliye ek guess ko dohrao. Har dekhe hue pixel ke liye $(x_b, y_b)$ nikalo aur $(x, y) = (x_b, y_b)$ se shuru karo. Ek **step** purane $(x, y)$ se $g$, $d_x$ aur $d_y$ nikalta hai aur phir dono nayi values ek saath rakhta hai:

$$x = \frac{x_b - d_x}{g}, \quad y = \frac{y_b - d_y}{g}$$

Pixel us pehle step ke baad rukta hai jismein $x$ aur $y$ dono `tol` se **kam** badle; us step ki values rakhi jaati hain. `most` steps ke baad bhi ruk jaata hai. Har pixel apne hisaab se rukta hai.

**`straighten_kerb(seen, camera, lens, tol, most)` likho.** `seen` ki shape `(n, 2)` hai. Teen arrays return karo: seedhe kiye pixels, shape `(n, 2)`; har pixel ke steps ki ginti, integers, shape `(n,)`; aur har ek ka gap, shape `(n,)`. **Gap** pixels mein wo doori hai jo dekhe hue pixel aur tumhare jawab ko phir se modne par mile pixel ke beech hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
