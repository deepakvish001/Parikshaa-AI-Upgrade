Ek map maker ke computer par gaon ka purana map hai. Use nayi sheet par bithane ke liye wo kuch moves karta hai, **ek ke baad ek**, hamesha point $(0, 0)$ ke around. Teen tarah ke moves hain:

- `turn a`: `a` degrees ghumao, **anticlockwise** (negative `a` clockwise ghumata hai),
- `stretch a b`: $x$ ban jaata hai $a \cdot x$ aur $y$ ban jaata hai $b \cdot y$,
- `slant k`: $x$ ban jaata hai $x + k \cdot y$ aur $y$ wahi rehta hai.

Har move ek 2 by 2 matrix hai. Angle $\theta$ se ghumane par naya point ye hai:

$$x' = x \cos\theta - y \sin\theta$$

$$y' = x \sin\theta + y \cos\theta$$

Saare moves milkar phir se **ek hi** 2 by 2 matrix $M$ hain: column ki tarah likhe har point $p$ ki aakhri jagah $M p$ hai.

**`one_table(moves, points)` likho.** `moves` tuples ki list hai, usi kram mein jismein moves hote hain, jaise `("turn", 90.0)`, `("stretch", 2.0, 1.0)` ya `("slant", 0.5)`; ye khaali bhi ho sakti hai. `points` float array hai, shape `(n, 2)`, har row mein ek point $(x, y)$. `M` return karo, shape `(2, 2)`, aur hile hue points, shape `(n, 2)`. Koi move na ho to `M` identity hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
