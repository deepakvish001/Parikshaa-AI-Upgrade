Ek auto union fare ka andaza ek rule se lagati hai: `fare = x · w + b`. Yahan `x` mein ride ke `d` numbers hain (doori, waiting time waghera), `w` mein har ek ka ek daam hai, aur `b` wo fixed hissa hai jo har ride deti hai.

Kuch purane bill theek se padhe nahi jaate, isliye ride $i$ ka ek bharosa $s_i \ge 0$ hai. Jis ride ka bharosa 0 hai wo bilkul use nahi hoti. Ek guess ka loss ye hai

$$L(w, b) = \frac{\sum_i s_i \,(x_i \cdot w + b - y_i)^2}{\sum_i s_i} + \lambda \sum_k w_k^2$$

Doosra hissa daamon ko chhota rakhta hai. Fixed hissa `b` usme **nahi** hai. Agar saare bharose 0 hon, to pehla hissa 0 hai.

**`loss_and_pull(X, y, s, w, b, lam)` likho.** Teen cheezein return karo: loss, derivative $\partial L / \partial b$, aur `d` derivatives $\partial L / \partial w_k$ ka array.

- `X` ki shape `(n, d)` hai, `s` ki shape `(n,)` aur `w` ki shape `(d,)`; `b` aur `lam` seedhe floats hain.
- `y` ek column hai, shape `(n, 1)`, jaisa sheet se padha gaya tha.

Inputs ko mat badalna. Function ke aas paas ka program use unhi rides par 1000 tak guesses `(w, b)` ke liye ek ek baar bulata hai, aur result print karta hai.
