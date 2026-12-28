Do traffic cameras ek hi pal mein ek crossing dekh rahe hain. Koi photo 1 mein ek gaadi par click karta hai. Gaadi kitni door hai, ye kisi ko nahi pata, isliye photo 2 mein wo kai pixels par ho sakti hai, par wo saare **ek seedhi line** par hain. Tumhe wo line nikalni hai, aur phir photo 2 ki wo gaadi jo us par sabse achhi baithti hai.

Camera `(K, R, t)` hai. Duniya ki jagah $P$ ke camera coordinates $(X, Y, Z) = R\,P + t$ hain, aur uska pixel $(u, v)$ hai jahan $(u Z, v Z, Z) = K\,(X, Y, Z)$. Dono cameras ke apne `K`, `R` aur `t` hain.

Photo 1 ke click kiye pixel ko $p = (u_1, v_1, 1)$ likho aur photo 2 ki gaadi ko $q = (u_2, v_2, 1)$. Ek 3 × 3 matrix $F$ hai, jo ek multiple tak tay hai, aur duniya ki **har** jagah ke do pixels ke liye $q^\top F p = 0$ hota hai. Tab $F p$ mein photo 2 ki line $a u + b v + c = 0$ ke numbers $(a, b, c)$ hain, aur $F^\top q$ mein photo 1 ki us line ke jo $q$ ki hai. Jodi kitni kharab baithti hai, ye uski **Sampson distance** hai, jo galti ko dono photos mein baant deti hai:

$$s(p, q) = \frac{|q^\top F p|}{\sqrt{(F p)_0^2 + (F p)_1^2 + (F^\top q)_0^2 + (F^\top q)_1^2}}$$

Index 0 vector ka pehla number hai aur 1 doosra.

**`match_cars(first, second, clicks, cars, limit)` likho.** `first` aur `second` tuples `(K, R, t)` hain, shapes `(3, 3)`, `(3, 3)`, `(3,)`. `clicks` ki shape `(n, 2)` hai, `cars` ki shape `(m, 2)`. Chaar arrays return karo:

- lines, shape `(n, 3)`: har click ke liye `a, b, c`, aise scale kiye ki $a^2 + b^2 = 1$ aur $c > 0$ ho;
- sabse achhi gaadi, integers, shape `(n,)`: `cars` ki wo row jiska $s$ sabse chhota hai, ya `-1` agar wo $s$ `limit` se upar hai;
- photo 2 mein us gaadi ki line se doori, pixels mein, shape `(n,)`;
- us gaadi ka $s$, shape `(n,)`.

Jahan sabse achhi gaadi `-1` hai, wahan dono distances 0 hain. Do clicks ek hi gaadi chun sakte hain. Inputs ko mat badalna.
