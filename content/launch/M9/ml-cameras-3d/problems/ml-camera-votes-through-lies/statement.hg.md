Flat khet ki do photos ke matches se, jinme kai galat hain, unke beech ka 3 × 3 matrix $H$ nikaalo.

Match kehta hai ki photo 1 ka spot $(x, y)$ photo 2 ka spot $(u, v)$ hai. Sachche matches follow karte hain

$$(a, b, c) = H\,(x, y, 1), \quad u = \frac{a}{c}, \quad v = \frac{b}{c}$$

Chaar matches $H$ ko ek multiple tak fix karte hain. `samples` mein pehle se chune chaar-chaar ke samples hain, order mein try hote hain. Spots $P, Q, S$ ke liye $D(P, Q, S) = (Q - P)_x (S - P)_y - (Q - P)_y (S - P)_x$.

**Har sample ke liye:**

1. **Skip** karo agar uske chaar triples of matches (dono photos mein same order) mein se kisi ka $|D|$ photo 1 ya 2 mein `flat` se kam ho, ya dono photos mein $D$ ka sign alag ho.
2. Warna wo $H$ lo jo uske chaar matches par exact fit ho, aisa sign ki chaaron par $c > 0$.
3. **Votes:** match tab vote deta hai jab uske photo 1 spot par $c > 0$ ho **aur** $(a/c, b/c)$ se $(u, v)$ ki doori zyada se zyada `limit` ho.
4. Har pehle sample se zyada votes wala naya **best** hai; barabar kuch nahi badalta.
5. **Kaafi?** (skip hue sample ke baad bhi) ab tak dekhe $i$ samples (skip samet) aur $w$ (best ke votes divide matches ki ginti; best na ho to 0) lekar ruko agar

$$(1 - w^4)^i \le \text{miss}$$

**End mein** taiyaar `fit(p, q)` un saare matches par call karo jinhone best ko vote diya. Wo sahi sign wala least-squares $H$ deta hai. Is $H$ ke votes rule 3 se gino.

**`elect_matrix(first, second, samples, limit, flat, miss, asks)` likho.** `first`, `second` `(n, 2)`, `samples` `(s, 4)` 0 se row numbers, `asks` `(k, 2)`. Return karo: best sample ka number **1 se**; dekhe gaye samples; uske votes; naye $H$ ke votes; aur naye $H$ se `asks` ke $(a/c, b/c)$, `(k, 2)`. Saare samples skip hue to 0, samples ki ginti, 0, 0 aur zeros. Inputs ko mat badalna.
