2D moves ki list ko ek 2 by 2 matrix me jodo aur points par lagao.

Saare moves $(0, 0)$ ke chaaron or hote hain, **ek ke baad ek**:

- `turn a`: `a` degrees **anticlockwise** ghumao (negative clockwise);
- `stretch a b`: $x$ $a \cdot x$ ban jaata hai, $y$ $b \cdot y$;
- `slant k`: $x$ $x + k \cdot y$ ban jaata hai, $y$ wahi rehta hai.

Angle $\theta$ ke turn ke liye:

$$x' = x \cos\theta - y \sin\theta$$

$$y' = x \sin\theta + y \cos\theta$$

Saare moves milkar **ek** 2 by 2 matrix $M$ hain: column $p$ wala point $M p$ par pahunchta hai.

**`one_table(moves, points)` likho.** `moves` tuples ki list hai, karne ke order me, jaise `("turn", 90.0)`, `("stretch", 2.0, 1.0)` ya `("slant", 0.5)`; khaali bhi ho sakti hai. `points` shape `(n, 2)` ka float array hai, har row ek point $(x, y)$.

**Shape `(2, 2)` wala `M`, aur shape `(n, 2)` wale moved points return karo.** Koi move na ho to `M` identity hai. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
