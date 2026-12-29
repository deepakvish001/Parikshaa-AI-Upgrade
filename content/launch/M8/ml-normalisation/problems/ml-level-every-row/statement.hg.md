Batch ki har row ko sirf uske apne numbers se, do tareekon se, normalise karo.

`D` numbers wali ek row $x$ ke liye:

$$\mu = \frac{1}{D}\sum_{j} x_j \qquad \sigma^2 = \frac{1}{D}\sum_{j} (x_j - \mu)^2$$

$$a_j = \text{gain}_j \cdot \frac{x_j - \mu}{\sqrt{\sigma^2 + \epsilon}} + \text{shift}_j$$

Doosra tareeka mean nahi ghatata aur usme shift nahi:

$$b_j = \text{gain}_j \cdot \frac{x_j}{\sqrt{\frac{1}{D}\sum_{k} x_k^2 + \epsilon}}$$

Variance ka divisor `D` hai, aur chhota $\epsilon$ (`eps`) root ke **andar** judta hai.

**`level_rows(x, gain, shift, eps)` likho.** `x` `(B, T, D)` shape ka float array hai: `T` words wale `B` sentences. `gain` aur `shift` ka shape `(D,)` hai, saari rows ke liye same. Dono arrays `a` aur `b` return karo, har ek `(B, T, D)`. Inputs ko mat badalna.
