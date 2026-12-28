Ek sentence network tak table ban kar pahunchta hai: har word ke liye `D` numbers ki ek row. Kuch rows tez hain (bade numbers) aur kuch dheemi. Agli layer se pehle har row ko ek level par laaya jaata hai, **sirf uske apne numbers se**. Iske do aam tareeke hain.

`D` numbers wali ek row $x$ ke liye:

$$\mu = \frac{1}{D}\sum_{j} x_j \qquad \sigma^2 = \frac{1}{D}\sum_{j} (x_j - \mu)^2$$

$$a_j = \text{gain}_j \cdot \frac{x_j - \mu}{\sqrt{\sigma^2 + \epsilon}} + \text{shift}_j$$

Doosra tareeka sasta hai. Wo mean nahi ghatata aur usme shift nahi hota:

$$b_j = \text{gain}_j \cdot \frac{x_j}{\sqrt{\frac{1}{D}\sum_{k} x_k^2 + \epsilon}}$$

Yahan $\mu$ row ka mean hai, $\sigma^2$ uska variance (divisor `D` hai), aur $\epsilon$ ek chhota number `eps` hai jo root ke **andar** judta hai.

**`level_rows(x, gain, shift, eps)` likho.** `x` ek float array hai, shape `(B, T, D)`: `T` words wale `B` sentences. `gain` aur `shift` ki shape `(D,)` hai aur ye sab rows ke liye same hain. Do arrays `a` aur `b` return karo, dono ki shape `(B, T, D)`. Inputs ko mat badalna.
