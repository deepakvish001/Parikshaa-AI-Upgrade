Ek scooter ki number plate side se dikh rahi hai, isliye uska door wala sira chhota lagta hai. Kuch matches pata hain: photo ka point `(x, y)` seedhi plate ka point `(u, v)` hai. Wo 3 × 3 matrix $H$ dhoondho jo poori photo ko seedha kar de. Wo point ko aise map karti hai:

$$(a, b, c) = H\,(x, y, 1), \quad u = \frac{a}{c}, \quad v = \frac{b}{c}$$

Matches haath se click kiye gaye hain, isliye chaar se zyada hon to koi $H$ sab par fit nahi hoti. Jawab in rules se tay hota hai.

1. **Rescale.** Photo ke points ko khiskao taaki unka mean $(0, 0)$ ho, phir ek hi number se multiply karo taaki $(0, 0)$ se unki **mean distance** $\sqrt{2}$ ho. Yahi kaam plate ke points ke liye alag se karo. Rule 2 mein inhi results ko $(x, y)$ aur $(u, v)$ kaho.
2. **Fit.** Jin matrices $G$ ke nau numbers ke squares ka sum 1 hai, unmein se wo lo jiska saare matches par ye sum sabse kam ho, yahan $(a, b, c) = G\,(x, y, 1)$:

$$\sum (u\,c - a)^2 + (v\,c - b)^2$$

3. **Undo.** $G$ ko us matrix $H$ mein badlo jo diye gaye points par waise hi kaam kare.
4. **Size aur sign tay karo.** $H$ ko uske nau squares ke sum ke root se divide karo. Phir sign aisa chuno ki **pehle** photo point par $c > 0$ ho.

**`flatten_plate(photo, plate, ask)` likho.** `photo` aur `plate` ki shape `(n, 2)` hai, row by row matches. `ask` ki shape `(m, 2)` hai: photo ke aur points. Teen arrays return karo: `H`; shape `(m,)` ka boolean array, jahan $c > 0$ wahan true; aur map kiye points, shape `(m, 2)`. Jis point par $c < 0$ hai wo us line ke paar hai jahan plate ka plane gayab ho jaata hai; uski row `0, 0` hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
