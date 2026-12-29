Point matches se wo 3 × 3 matrix $H$ nikaalo jo tirchhi photo ko flat plate par le jaaye.

Match kehta hai ki photo point `(x, y)` plate point `(u, v)` hai:

$$(a, b, c) = H\,(x, y, 1), \quad u = \frac{a}{c}, \quad v = \frac{b}{c}$$

Matches haath se click hue hain, to chaar se zyada hon to koi $H$ sab par fit nahi. Jawab in rules se fix hota hai.

1. **Rescale.** Photo points ko aise shift karo ki mean $(0, 0)$ ho, phir scale karo ki $(0, 0)$ se unki **mean doori** $\sqrt{2}$ ho. Plate points ke liye alag se yahi karo. Results ko rule 2 mein $(x, y)$, $(u, v)$ kaho.
2. **Fit.** Jin $G$ ke nau numbers ke squares ka sum 1 ho, unme se wo lo jiska $\sum \left((u c - a)^2 + (v c - b)^2\right)$ matches par sabse kam ho, jahan $(a, b, c) = G(x, y, 1)$.
3. **Undo.** $G$ ko us $H$ mein badlo jo diye hue points par chale.
4. **Size aur sign.** $H$ ko uske nau squares ke sum ke root se divide karo, phir sign aisa chuno ki **pehle** photo point par $c > 0$ ho.

**`flatten_plate(photo, plate, ask)` likho.** `photo`, `plate` `(n, 2)` hain, row by row matches; `ask` `(m, 2)` aur photo points hain. Return karo: `H`; boolean array `(m,)`, jahan $c > 0$ wahan true; aur mapped points `(m, 2)`. $c < 0$ wala point plate plane ki vanishing line ke paar hai; uski row `0, 0`. Inputs ko mat badalna.
