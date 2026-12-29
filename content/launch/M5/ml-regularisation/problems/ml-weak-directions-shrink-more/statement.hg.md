Ridge penalties ki lambi list ke liye batao har ek fit ko kitna sikodti hai, har baar shuru se solve kiye bina.

Penalty $\lambda$ ke liye ridge weights $w_\lambda$ ye sabse chhota karte hain (bina intercept):

$$\|y - Xw\|^2 + \lambda \|w\|^2$$

$X$ mein har din ki ek row, $y$ targets, $\|v\|^2$ squares ka jod. $s_1, \dots, s_k$ $X$ ke singular values hain, $k = \min(n, d)$; value 0 bhi ho sakti hai. Direction $i$ apne sade least squares fit ka ye **hissa** rakhti hai:

$$f_i = \frac{s_i^2}{s_i^2 + \lambda}$$

**`shrink_report(X, y, lams)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`, `lams` ka `(m,)`, har penalty kam se kam 1. **`(m, 4)` shape ka array return karo**, har penalty ki row mein:

1. $k$ directions mein sabse chhota hissa;
2. **effective number of weights**, saare $k$ hisson ka jod;
3. squared error $\|y - Xw_\lambda\|^2$ (jod, mean nahi);
4. squared size $\|w_\lambda\|^2$.

`lams` ka kram rakho. Inputs mat badalna. Hazaaron penalties ho sakti hain.
