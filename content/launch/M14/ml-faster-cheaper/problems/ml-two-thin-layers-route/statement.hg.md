Weight matrix $W$ ko do patli matrices $AB$ se badlo, sabse chhoti width se jisme error limit ke andar rahe.

**`thin_pair(W, eps, batch)` likho.** $W$ `(m, n)` hai; $A$ `(m, k)`, $B$ `(k, n)`, `k` kam se kam `1`, zyada se zyada `m` aur `n` mein se chhota.

$$e = \frac{\|W - AB\|_F}{\|W\|_F}, \qquad \|M\|_F = \sqrt{\sum_{i,j} M_{ij}^2}$$

$W$ poora zeros ho to $AB$ bhi zeros hone par $e$ `0` hai.

Wo **sabse chhoti** width $k$ dhundho jiske liye kisi pair ka $e \le \text{eps} + 10^{-9}$ ho, aur us width ke liye **sabse kam mumkin** error wala pair.

**Chaar cheezein return karo:**

- `A` `(m, k)` aur `B` `(k, n)` (sabse kam error wala koi bhi pair);
- `thin`: `True` jab pair ko **strictly kam** multiplications lagein: ek input pair se $k(m + n)$, bina $m \cdot n$;
- `batch` inputs ke multiplications, `thin` ho to pair se, warna moti layer se.

`W` ko mat badalna.
