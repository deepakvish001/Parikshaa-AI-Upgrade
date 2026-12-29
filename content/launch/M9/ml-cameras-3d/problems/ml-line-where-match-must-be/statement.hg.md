Ek camera mein click kiye points ke doosre camera mein epipolar lines aur sabse achha match dhoondho.

Camera `(K, R, t)` hai. World ki jagah $P$ ke camera coordinates $(X, Y, Z) = R P + t$ hain, aur uska pixel $(u, v)$, $(u Z, v Z, Z) = K(X, Y, Z)$ poora karta hai.

Photo 1 ka pixel $p = (u_1, v_1, 1)$ aur photo 2 ka $q = (u_2, v_2, 1)$ ho, to ek 3 × 3 matrix $F$ (multiple tak) hai jisse **har** world jagah ke do pixels ke liye $q^\top F p = 0$ hota hai. $F p$ photo 2 ki line $a u + b v + c = 0$ hai, aur $F^\top q$, $q$ ke liye photo 1 ki line. Jodi ki galti **Sampson distance** hai:

$$s(p, q) = \frac{|q^\top F p|}{\sqrt{(F p)_0^2 + (F p)_1^2 + (F^\top q)_0^2 + (F^\top q)_1^2}}$$

Index 0 vector ka pehla number hai, 1 doosra.

**`match_cars(first, second, clicks, cars, limit)` likho.** `first`, `second` `(K, R, t)` hain, shapes `(3, 3)`, `(3, 3)`, `(3,)`. `clicks` `(n, 2)`, `cars` `(m, 2)`. Return karo:

- lines `(n, 3)`: har click ka `a, b, c`, aise scaled ki $a^2 + b^2 = 1$ aur $c > 0$;
- best car, integers `(n,)`: sabse kam $s$ wali `cars` ki row, ya `-1` agar wo $s$ `limit` se upar;
- photo 2 mein us car se line tak pixel doori, `(n,)`;
- us car ka $s$, `(n,)`.

Jahan best car `-1` hai, dono doori 0 hain. Do clicks same car chun sakte hain. Inputs ko mat badalna.
