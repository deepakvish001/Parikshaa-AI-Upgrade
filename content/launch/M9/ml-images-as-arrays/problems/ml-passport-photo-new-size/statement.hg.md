Photo ko naye size par dobara banao, nearest neighbour ya bilinear blending se.

`img` float array `(H, W, C)` hai. Pixel `i`, `i` se `i + 1` tak dhakta hai, to uska **centre `i + 0.5`** hai. Nayi photo same kaagaz ko `H2` rows aur `W2` columns se dhakti hai; nayi row `i` ka centre purani photo par yahan padta hai

$$p = \frac{(i + 0.5) \cdot H}{H_2}$$

aur columns bhi `W`, `W2` se waise. Do tareeke:

- `"near"`: us point ko dhakne wala purana pixel copy karo, row $⌊p⌋$ (column bhi). Theek do pixels ke beech wala point bade index ko jaata hai.
- `"blend"`: $q = p - 0.5$, `0` … `H - 1` mein clamp. $a = ⌊q⌋$, $f = q - a$ lekar row `a` ko weight $1 - f$ aur row `a + 1` ko $f$; columns bhi waise. Naya pixel chaar purane pixels ka sum hai, har ek apne row aur column weight se guna.

**`new_size(img, H2, W2, way)` likho.** `(H2, W2, C)` return karo. Round mat karo, chhota karte waqt pehle smooth mat karo, aur `img` ko mat badalna.
