ReLU network mein har row ka gradient norm nikaalo, har row ko `limit` par clip karo, aur jodo.

`(n, d)` shape ka $A_0 = X$ ho to `L` mein layer $l$ ye nikaalti hai:

$$Z_l = A_{l-1} W_l + b_l$$

`Ws` aur `bs` lists hain: $W_l$ ka shape (size in, size out), $b_l$ ka (size out,). Aakhri chhodkar har layer ke baad ReLU, $A_l = \max(0, Z_l)$, theek 0 par slope 0. $Z_L$ mein `k` classes ke scores. Sahi class $y_i$ aur natural log ke saath row $i$ ka loss:

$$\ell_i = -\log \frac{e^{s_y}}{\sum_j e^{s_j}}$$

jahan $s$ $Z_L$ ki row $i$ hai aur $y$ matlab $y_i$. $g_i$ **saare** $W_l$ aur $b_l$ ke **saare** numbers par $\ell_i$ ka gradient hai, ek lambi list:

$$\|g_i\| = \sqrt{\sum_q g_{iq}^2}$$

Jis row ka size `limit` se upar ho uska poora $g_i$ theek `limit` size tak chhota hota hai; baaki waise. Phir rows **jodi** jaati hain (average nahi).

**`calm_gradient(X, Ws, bs, y, limit)` likho.** Chhota karne se **pehle** ke `n` sizes $\|g_i\|$ ka array, phir har layer ke jode gradient ki do lists `dWs` aur `dbs` (`Ws` aur `bs` ke shapes mein) **return karo**. Inputs mat badalna.

20,000 rows aur 20,000 weights par har row ka alag gradient 3 GB bharta; tumhare paas 512 MB hai.
