Achha step size pehle se kisi ko pata nahi hota. Ek surakshit aadat ye hai ki pehle bada step try karo aur use tab tak chhota karo jab tak loss kaafi na gire. Ye kaam tum kai starting points ke liye ek saath karoge.

$n$ rows par weight vector $w$ ka loss ek smooth kism ke absolute miss ka mean hai:

$$f(w) = \frac{1}{n} \sum_{i=1}^{n} \left( \sqrt{1 + r_i^2} - 1 \right), \quad r_i = x_i \cdot w - y_i$$

Ek start $w$ ke liye $g = \nabla f(w)$ maano. Try karne wale steps, isi kram mein, ye hain: $s_0,\ s_0 q,\ s_0 q^2,\ \dots,\ s_0 q^{m}$, jahan $m$ yani `most`. Step $s$ **achha** hai jab

$$f(w - s g) \le f(w) - c \cdot s \cdot \|g\|^2$$

**`first_good_steps(X, y, W, s0, q, c, most)` likho.** `X` ki shape `(n, d)`, `y` ki shape `(n,)` aur `W` ki shape `(p, d)` hai: `W` ki har row ek start hai. `(p,)` shape ke do arrays return karo:

- `steps`: har start ke liye list ka pehla achha step. Ye `0` hai jab list ka koi step achha na ho, aur tab bhi jab $g$ ki har entry 0 ho.
- `losses`: wo step lene ke baad ka loss, jo step `0` hone par $f(w)$ hi hai.

Har start ka apna step hota hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
