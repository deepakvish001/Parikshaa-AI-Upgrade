**Aakhri** token ke liye grouped-query attention nikaalo: `H` query heads `G` key-value heads share karte hain, to har token ke liye kam rakhna padta hai.

`H`, `G` ka multiple hai. Query heads `0` se `H - 1` numbered hain. Pehle `H / G` heads key-value head 0 use karte hain, agle `H / G` head 1, aur aage. `H = 6` aur `G = 2` par query heads 0, 1, 2 key-value head 0 aur heads 3, 4, 5 key-value head 1 use karte hain.

Token rows `X` hain, shape `(n, d)`. Weights: `Wq` `(d, H*h)`, aur `Wk`, `Wv` `(d, G*h)`. `X @ Wq` ke pehle `h` columns query head 0 ke, agle `h` head 1 ke, aur aage; `X @ Wk` aur `X @ Wv` usi tarah key-value heads me bante hain.

Sirf aakhri token poochta hai. Query head `a`, apni query $q$ aur apne key-value head ke keys $k_j$, values $v_j$ ke saath, deta hai

$$o_a = \sum_{j=0}^{n-1} w_j v_j, \qquad w_j = \frac{\exp(q \cdot k_j / \sqrt{h})}{\sum_{l=0}^{n-1} \exp(q \cdot k_l / \sqrt{h})}$$

**`last_token_heads(X, Wq, Wk, Wv, H, G)` likho.** Do cheezein return karo:

1. `out`: `(H, h)` shape ka array, row `a` $o_a$ hai. Uske baad koi mixing matrix nahi.
2. `kept`: is layer ko **ek** token ke liye kitne numbers rakhne hain, keys aur values milakar.

Scores 1000 se bade ho sakte hain, phir bhi answer proper number hona chahiye. `n` 20000 tak ho sakta hai, isliye NumPy se saare tokens ek saath karo. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
