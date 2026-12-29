Clue columns ka wo pair dhundo jo milkar chhupe card ke baare me sabse zyada bataye.

`n` purane rounds ke shares ko chances maano. Clue $X$ aur card $Y$ ki **information** bits me:

$$I(X; Y) = \sum_{x, y} p(x, y) \cdot \log_2 \frac{p(x, y)}{p(x) \cdot p(y)}$$

sirf hone wale pairs par. Do clues saath ek bada clue hain jiski value $(x_a, x_b)$, information $I(X_a, X_b; Y)$. $a$ pata hone ke baad $b$ jo extra jodta hai:

$$\text{extra} = \sum_v p(X_a = v) \cdot I(X_b; Y \mid X_a = v)$$

har group $X_a = v$ ka weight rounds me uska share.

**`best_clue_pair(clues, card)` likho.** `clues` `(n, m)` integer array, `card` `(n,)`. Sabse bade $I(X_a, X_b; Y)$ wala pair $a < b$ dhundo. Sabse bade se `0.000000001` ke andar wale tie: sabse chhota `a`, phir `b`.

**`a, b, alone_a, alone_b, extra, together` return karo:** pair (0 se), $I(X_a; Y)$, $I(X_b; Y)$, $a$ diya ho to $b$ ka extra, aur $I(X_a, X_b; Y)$.

120 clues (7140 pairs) aur 3000 se zyada rounds ho sakte hain. Aas paas ka program cases padhta hai aur results print karta hai.
