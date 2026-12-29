Kai ridge penalties ke liye leave-one-out mean squared miss aur sabse badi miss nikaalo: **ek** row chhupao, baaki sab se seekho, chhupi ko guess karo.

Penalty $\lambda$ aur chhupi row $i$ ke liye base $b$ aur weights $w$ nikaalo jo ye sabse chhota karein (base par penalty nahi, aur rows kitni bhi bachein penalty wahi number hai):

$$\sum_{j \ne i} (y_j - b - x_j \cdot w)^2 + \lambda \|w\|^2$$

$x_j$ `X` ki row $j$ hai, $y_j$ uska target aur $\|w\|^2$ squared weights ka jod. Row $i$ ki **miss** $m_i = y_i - b - x_i \cdot w$ hai, us $b$ aur $w$ se jinhone row $i$ kabhi nahi dekhi. Har penalty ke liye chahiye

$$\frac{1}{n} \sum_{i=1}^{n} m_i^2 \qquad \text{and} \qquad \max_i |m_i|$$

**`leave_one_out(X, y, lams)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`, `lams` mein `L` penalties. **`(L, 2)` shape ka array return karo**: har penalty ke liye, kram mein, mean squared miss aur miss ka sabse bada size. Inputs mat badalna.

1,000 rows aur 200 penalties par 200,000 models bante hain. Unhe ek-ek karke seekhne ka time nahi.
