Network ke har hidden unit ko rescale karo (outputs same rakhte hue) taaki uske weights jitne ho sake chhote hon.

**`lightest_units(W, b, V, p)` likho.** `W` `(h, d)`, `b` aur `p` `(h,)`, `V` `(k, h)`: `d` inputs, `h` hidden units, `k` outputs. `p[j]` 1, 2 ya 3:

$$z_j = \sum_i W_{ji} x_i + b_j, \quad u_j = \max(0, z_j)^{p_j}, \quad y_o = \sum_j V_{oj} u_j$$

Kisi unit `j` aur $s > 0$ ke liye `W` ki row `j` aur `b[j]` ko $s$ se multiply kar sakte ho, agar `V` ke column `j` ko us ek number se multiply karo jisse har `x` par har output `y` same rahe. Har unit ka apna $s$.

Net ka weight `W`, `b`, `V` ki **saari** entries ke squares ka jod hai; har entry ek unit ki hai, to ye `h` hisson ka jod hai.

**Length `h` ka array return karo**: har unit ke hisse ko jis sabse chhoti value tak la sakte ho. Value ke paas pahunchte hain par milti nahi, to wahi return karo. Inputs ko mat badalna.
