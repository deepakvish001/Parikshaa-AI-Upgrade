Quadratic bowl par heavy-ball aur Nesterov momentum ke liye har setting ka long-run rate, best setting aur sabse achha mumkin rate nikaalo.

**`long_run(h, kind, eta, beta)` likho.** `h` length `n` ka 1-D float array; baaki length `m`, har setting ki ek entry. Loss:

$$f(x) = \frac{1}{2} \sum_i h_i x_i^2$$

saare $h_i > 0$. Kind `0` (jahan khada wahan slope), kind `1` (look-ahead):

$$\text{kind 0:} \quad x_{k+1} = x_k + \beta (x_k - x_{k-1}) - \eta \nabla f(x_k)$$

$$\text{kind 1:} \quad v_k = x_k + \beta (x_k - x_{k-1}), \quad x_{k+1} = v_k - \eta \nabla f(v_k)$$

**Rate** $r$ sabse bure pehle points $x_0, x_1$ ke liye $\limsup \|x_k\|^{1/k}$ hai. **Floor** fixed real $p, q, s$ (inhi curvatures ke liye chune) wale **har** rule mein sabse chhota rate hai:

$$x_{k+1} = x_k + p (x_k - x_{k-1}) - q \nabla f(x_k) - s \nabla f(x_{k-1})$$

**Chaar cheezein return karo:**

- `rates`, har setting ka;
- `best`, sabse chhote rate ki jagah (0 se); sabse chhote se `0.000001` ke andar barabar, pehla jeetta hai;
- `steps`, best $r$ ke liye sabse chhota whole $k \ge 1$ jahan $r^k \le 0.1$, ya rate 1 ya zyada ho to `-1`;
- `floor`.

Inputs ko mat badalna.
