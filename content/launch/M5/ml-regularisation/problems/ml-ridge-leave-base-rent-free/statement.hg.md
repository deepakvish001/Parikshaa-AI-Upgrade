Ridge regression fit karo jisme **base rent** `b` par penalty nahi lagti, par feature rates par lagti hai.

Feature rows $x_i$ aur rents $y_i$ wale $n$ rooms ke liye wo numbers nikaalo jo ye jod sabse chhota karein:

$$J(b, w) = \sum_{i=1}^{n} (y_i - b - x_i \cdot w)^2 + \lambda \sum_{j=1}^{d} w_j^2$$

$w$ mein $d$ rates hain aur $\lambda$ penalty hai. Pehla hissa **jod** hai, mean nahi, aur $b$ doosre hisse mein nahi.

**`rent_line(X, y, lam)` likho.** `X` `(n, d)` shape ka float array hai, `y` ka shape `(n,)`, `lam` positive. **`b`** (ek number) **aur `w`** (shape `(d,)`) **return karo**. `lam` positive hai isliye theek ek best jawab hota hai, rooms features se kam hon tab bhi. Inputs mat badalna.
