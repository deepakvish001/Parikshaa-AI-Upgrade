Camera mount rotation aur phir turns ki list, jo **quaternions** $(w, x, y, z)$ mein di hai, points par lagao.

Pehle har quaternion ko uski length $\sqrt{w^2 + x^2 + y^2 + z^2}$ se divide karo. Phir $v = (x, y, z)$ lekar wo point $p$ ko banata hai

$$p' = p + 2w\,(v \times p) + 2\,v \times (v \times p)$$

($\times$ cross product hai). $-w, -x, -y, -z$ wahi turn dete hain.

Point $p$ pehle 3 × 3 rotation `mount` se ghoomta hai ($M p$, $p$ column), phir row 0 wale turn se, phir row 1, aur aage. Har turn ground ke fixed axes ke baare mein hai.

**`drone_after_turns(quats, mount, points)` likho.** `quats` `(k, 4)` hai, har row `w, x, y, z`, hamesha length 1 ki **nahi**; `k` 0 ho sakta hai. `mount` `(3, 3)`, `points` `(n, 3)`. Return karo:

- ghume hue points, `(n, 3)`;
- length 1 wala wo ek quaternion `(w, x, y, z)` jo mount aur saare turns ek saath karta hai. Aise do mein se wo do jiska `0.000001` se bade size wala **pehla number** positive ho.

Inputs ko mat badalna.
