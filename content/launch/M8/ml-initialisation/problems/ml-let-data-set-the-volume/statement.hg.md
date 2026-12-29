Asli data ke ek batch se har unit ka scale aur shift set karo, taaki har layer mean 0 aur variance 1 se shuru ho.

Network mein `L` layers hain. Rows samples hain; $H_0 = X$. Layer $l$ mein weights $W_l$ (shape `(units in, units out)`) aur unit ke knobs aise chalte hain:

$$Z_l = H_{l-1} W_l, \qquad Y_l = Z_l \odot s_l + b_l, \qquad H_l = \max(Y_l, 0)$$

$\odot$ entry by entry hai: $Z_l$ ka har column (ek unit) $s_l$ ke apne scale se multiply hota hai, phir $b_l$ ka apna shift judta hai. Max bhi entry by entry.

Saare $s_l$ aur $b_l$ aise chuno ki batch `X` ke liye **har** $Y_l$ ke har column ka mean 0 aur variance 1 ho (divisor $n$, rows ki ginti), har scale positive.

Jis unit ke $Z_l$ column ka standard deviation `0.000001` se kam ho wo **constant** hai: uska scale `1` hai, aur uska shift uska $Y_l$ column zero karta hai.

Phir knobs fixed rakho, doosra batch `fresh` bhejo, aur $Y_{L}$ dekho, max se pehle aakhri layer ka output.

**`set_the_volume(X, weights, fresh)` likho.** `weights` `L` float arrays ki list hai. Return karo: har layer ke 1-D arrays `(s, b)` ke pair ki list; `fresh` ke liye $Y_{L}$ ki saari entries ka mean; aur unka standard deviation (divisor: entries ki ginti). Inputs ko mat badalna.
