Quadratic bowl par gradient descent ke liye nikaalo ki har step size ko worst-case loss neeche laane aur wahin rakhne mein kitne steps lagte hain.

**`steps_until_low(h, etas, eps)` likho.** `h`, `etas` 1-D float arrays hain, lengths `n` aur `q`; saari curvatures $h_i \ge 0$.

$$f(x) = \frac{1}{2} \sum_i h_i x_i^2$$

Ek step: $x \leftarrow x - \eta \nabla f(x)$, $\eta > 0$. Start pata nahi, $\sum_i x_i^2 \le 1$. $F_k$ saare starts par `k` steps ke baad sabse bada loss hai.

Step size ka **count** sabse chhota whole $k \ge 0$ hai jahan $F_k \le \text{eps}$ ho aur har $j > k$ ke liye bhi $F_j \le \text{eps}$; koi na ho to `-1`.

**Do cheezein return karo:** `best`, **kisi bhi** step size $\eta > 0$ se mumkin sabse chhota count (`-1` nahi), aur `etas` ke har step size ke count ka integer array. Counts ek billion paar kar sakte hain. Inputs ko mat badalna.
