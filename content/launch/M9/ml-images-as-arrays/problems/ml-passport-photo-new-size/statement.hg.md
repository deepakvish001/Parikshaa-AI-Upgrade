Ek studio ek hi passport photo kheenchta hai, par har office ke form ko apni ginti ki rows aur columns chahiye. Photo ko naye size mein dobara banana hai.

`img` ek float array hai jiska shape `(H, W, C)` hai: rows, columns, colours. Kisi axis par pixel `i`, `i` se `i + 1` tak ki jagah gherta hai, isliye uska **centre `i + 0.5` par hai**. Nayi photo usi kagaz ko `H2` rows aur `W2` columns se dhakti hai. Isliye nayi row `i` ka centre purani photo par yahan girta hai:

$$p = \frac{(i + 0.5) \cdot H}{H_2}$$

Columns ke liye bhi aise hi, `W` aur `W2` ke saath. Naya pixel bharne ke do tareeke hain:

- `"near"`: jo purana pixel us point ko dhakta hai use copy karo: row $⌊p⌋$ ($p$ ko neeche ke whole number tak round karke), aur column ke liye bhi wahi. Jo point theek do pixels ke beech ho, wo bade index wale ka hai.
- `"blend"`: centres se naapo, $q = p - 0.5$, aur `q` agar `0` se `H - 1` ki range ke bahar ho to use range ke andar le aao. $a = ⌊q⌋$ aur $f = q - a$ ho, to row `a` ka weight $1 - f$ hai aur row `a + 1` ka $f$. Columns ke weights bhi aise hi milte hain. Naya pixel chaar purane pixels ka sum hai, har ek apne row weight aur column weight se guna hokar.

**`new_size(img, H2, W2, way)` likho.** `(H2, W2, C)` shape ka array return karo. Values ko round mat karo, photo chhoti ho rahi ho to pehle smooth mat karo, aur `img` ko mat badalna.
