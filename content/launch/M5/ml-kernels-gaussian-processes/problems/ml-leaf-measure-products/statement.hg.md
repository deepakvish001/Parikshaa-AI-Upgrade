Wo columns $\phi(x)$ nikaalo jinka seedha dot product degree-2 polynomial kernel ke barabar ho. `d` measures wali do pattiyan $x$ aur $z$ aise compare hoti hain:

$$k(x, z) = (x \cdot z + c)^2$$

jahan $x \cdot z = \sum_{i} x_i z_i$ aur $c \ge 0$ diya hai. Pattiyon ke **har** jode ke liye chahiye

$$\phi(x) \cdot \phi(z) = (x \cdot z + c)^2$$

Columns kaagaz par nikaalo. Unka kram ye hai:

1. har square $x_i^2$ ka ek column, $i$ 1 se `d` tak;
2. har product $x_i x_j$ ($i < j$) ka ek column: pehle $i = 1$ wale saare jode, $j$ badhta hua, phir $i = 2$, aur aage;
3. har sade measure $x_i$ ka ek column, $i$ 1 se `d` tak;
4. ek aakhri column jo har patti ke liye same ho.

Hisse 1 se 3 ke har column ko ek fixed number se guna karte hain, zero ya zyada, jo tumhe nikaalna hai. Aakhri column bhi zero ya zyada hai.

**`leaf_columns(X, c)` likho.** `X` `(n, d)` shape ka float array hai, har row ek patti. **Naye columns ka array return karo**, har row ek patti. `X` mat badalna.
