Imphal ka ek dance contest purane score cards par network train karta hai. Ek ajeeb card saare weights ko kheench sakta hai, isliye har card ke zor par ek **limit** hai.

Network mein `L` layers hain. $A_0 = X$ ka shape `(n, d)` hai, har card ki ek row, aur layer $l$ ye nikaalti hai

$$Z_l = A_{l-1} W_l + b_l$$

`Ws` aur `bs` lists hain: matrix $W_l$ ka shape (andar ka size, baahar ka size) hai aur $b_l$ ka (baahar ka size,). Aakhri ko chhod kar har layer ke baad ReLU hai, $A_l = \max(0, Z_l)$, jiska slope theek 0 par 0 hai. Aakhri $Z_L$ mein `k` classes ke scores hain. Akeli row $i$ ka loss, sahi class $y_i$ aur natural log ke saath, ye hai

$$\ell_i = -\log \frac{e^{s_y}}{\sum_j e^{s_j}}$$

jahan $s$ matrix $Z_L$ ki row $i$ hai aur $y$ ka matlab $y_i$ hai. $g_i$ loss $\ell_i$ ka gradient hai, **saare** $W_l$ aur $b_l$ ke **saare** numbers ke hisaab se, ek lambi list ki tarah. Uska size squares ke sum ka root hai:

$$\|g_i\| = \sqrt{\sum_q g_{iq}^2}$$

Jis row ka size `limit` se zyada hai, uska poora $g_i$ itna chhota kiya jaata hai ki size theek `limit` ho. Baaki rows waisi hi rehti hain. Phir sab rows jodi jaati hain (sum, mean nahi).

**`calm_gradient(X, Ws, bs, y, limit)` likho.** Teen cheezein return karo: chhota karne se **pehle** ke `n` sizes $\|g_i\|$ ka array, phir do lists `dWs` aur `dbs`, jinme har layer ka joda hua gradient ho, `Ws` aur `bs` ke shapes mein. Inputs ko mat badalna.

20,000 rows aur 20,000 weights par har row ka alag gradient 3 GB lega; tumhare paas 512 MB hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
