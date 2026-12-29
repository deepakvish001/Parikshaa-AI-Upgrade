`mean_squared_error(guess, truth)` ko theek karo taaki wo har class size ke liye mean squared error, ek number, lautaye.

$$E = \frac{1}{n}\sum_{i=1}^{n} (g_i - y_i)^2$$

Yahan $g_i$ bachche $i$ ke andaaze wale marks hain, $y_i$ asli marks, aur `n` bachche hain. Ekdum sahi guess par 0 aata hai.

Editor wala function kabhi error message se nahi rukta, par:

- Ek bachcha ho to jawab sahi hai.
- Teen bachchon me guess `10 20 30` aur asli marks `10 20 30` par `133.333333` aata hai. Aana chahiye `0`.
- Jab sab bachchon ka guess same aur asli marks same hon, jawab phir sahi hai.

**Bug dhundo aur function theek karo.**

- `guess` ki shape `(n, 1)` hai, kyunki guess karne wala program ek column ki table deta hai.
- `truth` ki shape `(n,)` hai, numbers ki seedhi list.

Aas paas ka program sahi hai: use mat badalna.
