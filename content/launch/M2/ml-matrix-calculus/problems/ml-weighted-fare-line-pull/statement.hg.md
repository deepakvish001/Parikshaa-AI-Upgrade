L2 penalty wale weighted linear model ka loss aur `b`, `w` ke derivatives lautao.

Fare ka andaaza `fare = x · w + b` hai, jahan `x` me ride ke `d` numbers hain. Ride $i$ ka trust $s_i \ge 0$; 0 matlab use nahi. Loss:

$$L(w, b) = \frac{\sum_i s_i \,(x_i \cdot w + b - y_i)^2}{\sum_i s_i} + \lambda \sum_k w_k^2$$

Penalty me `b` **nahi** hai. Saare trusts 0 hon to pehla hissa 0.

**`loss_and_pull(X, y, s, w, b, lam)` likho.**

**Teen cheezein return karo:** loss, $\partial L / \partial b$, aur `d` derivatives $\partial L / \partial w_k$ ka array.

- `X` `(n, d)`, `s` `(n,)`, `w` `(d,)`; `b` aur `lam` floats.
- `y` shape `(n, 1)` ka column hai.

Inputs ko mat badalna. Aas paas ka program same rides par 1000 tak guesses `(w, b)` ke liye ise call karta hai aur results print karta hai.
