Har starting point ke liye shrinking list me pehla wo step size dhundo jo loss kaafi ghata de.

$$f(w) = \frac{1}{n} \sum_{i=1}^{n} \left( \sqrt{1 + r_i^2} - 1 \right), \quad r_i = x_i \cdot w - y_i$$

Start $w$ ke liye $g = \nabla f(w)$. Steps $s_0,\ s_0 q,\ s_0 q^2,\ \dots,\ s_0 q^{m}$ isi order me try karo, jahan $m$ `most` hai. Step $s$ **achha** hai jab

$$f(w - s g) \le f(w) - c \cdot s \cdot \|g\|^2$$

**`first_good_steps(X, y, W, s0, q, c, most)` likho.** `X` ki shape `(n, d)`, `y` ki `(n,)` aur `W` ki `(p, d)`: har row ek start.

**Shape `(p,)` ke do arrays return karo:**

- `steps`: har start ka pehla achha step, ya `0` jab list me koi achha na ho, ya jab $g$ ki har entry 0 ho;
- `losses`: wo step lene ke baad ka loss, step `0` ho to khud $f(w)$.

Har start ka apna step hai. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
