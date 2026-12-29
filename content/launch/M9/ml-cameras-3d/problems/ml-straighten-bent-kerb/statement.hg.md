Wide lens se mude pixels ko wahan le jao jahan perfect lens rakhta.

`camera` mein `fx, fy, cx, cy` hain: pixel $(u, v)$ aur lens coordinates $(x, y)$, $u = f_x x + c_x$, $v = f_y y + c_y$ se jude hain.

`lens` mein `k1, k2, p1, p2, k3` hain, **isi order mein**. Lens asli $(x, y)$ ko mude $(x_b, y_b)$ par le jaata hai. $r^2 = x^2 + y^2$ ke saath:

$$g = 1 + k_1 r^2 + k_2 r^4 + k_3 r^6$$

$$d_x = 2 p_1 x y + p_2 (r^2 + 2x^2), \quad d_y = p_1 (r^2 + 2y^2) + 2 p_2 x y$$

$$x_b = g\,x + d_x, \quad y_b = g\,y + d_y$$

Wapas ka koi formula nahi, to iterate karo. Har dikhe pixel ke liye $(x_b, y_b)$ nikaalo aur $(x, y) = (x_b, y_b)$ se shuru karo. Ek **step** purane $(x, y)$ se $g$, $d_x$, $d_y$ nikaalta hai, phir dono ek saath set karta hai:

$$x = \frac{x_b - d_x}{g}, \quad y = \frac{y_b - d_y}{g}$$

Pixel us pehle step ke baad rukta hai jisme $x$ aur $y$ dono `tol` se **kam** badle (us step ki values rakhte hain), ya `most` steps ke baad. Har pixel apne aap rukta hai.

**`straighten_kerb(seen, camera, lens, tol, most)` likho.** `seen` `(n, 2)` hai. Return karo: seedhe pixels `(n, 2)`; har pixel ke steps, integers `(n,)`; aur har gap `(n,)`. **Gap** dikhe pixel aur tumhare jawab ko dobara modne se mile pixel ke beech ki pixel doori hai. Inputs ko mat badalna.
