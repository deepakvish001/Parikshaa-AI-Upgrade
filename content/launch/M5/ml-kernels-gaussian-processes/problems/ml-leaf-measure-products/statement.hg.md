Ek plant nursery har patti par `d` cheezein naapti hai. Do pattiyan $x$ aur $z$ is number se compare hoti hain:

$$k(x, z) = (x \cdot z + c)^2$$

Yahan $x \cdot z = \sum_{i} x_i z_i$ hai aur $c \ge 0$ diya hua number hai. Nursery ko har patti ke liye naye columns $\phi(x)$ chahiye, taaki seedha dot product pattiyon ke **har** jode ke liye wahi number de:

$$\phi(x) \cdot \phi(z) = (x \cdot z + c)^2$$

Kaagaz par nikaalo ki ye columns kya hain. Unka kram ye hai:

1. har square $x_i^2$ ka ek column, $i$ 1 se `d` tak;
2. har product $x_i x_j$ ka ek column jahan $i < j$: pehle $i = 1$ wale saare jode, $j$ badhte hue, phir $i = 2$, aur aise hi aage;
3. har seedhe naap $x_i$ ka ek column, $i$ 1 se `d` tak;
4. ek aakhri column jo har patti ke liye same hai.

Part 1 se 3 ka har column ek fixed number se multiply hota hai, jo zero ya zyada hai aur tumhe nikaalna hai. Aakhri column bhi zero ya zyada hai.

**`leaf_columns(X, c)` likho.** `X` ek float array hai, shape `(n, d)`, har row ek patti. Naye columns ka array return karo, har row ek patti. `X` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
