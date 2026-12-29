Har question vector ke liye sabse zyada cosine similarity wale `k` note vectors dhundho.

**`notes_same_way(notes, asks, k)` likho.**

- `notes`: integer array, shape `(n, d)`. Note `i` row `i` hai, ginti 0 se.
- `asks`: integer array, shape `(q, d)`, har row ek sawaal.

Sawaal $a$ aur note $b$ ki closeness hai

$$\text{closeness}(a, b) = \frac{a \cdot b}{\|a\| \, \|b\|}$$

Yahan $a \cdot b$ jagah-jagah ke products ka jod hai. $\|a\|$, $a$ ki length hai: uske squares ke jod ka square root. Agar $a$ ya $b$ mein sirf zeros hain to closeness `0` hai. Yaani vector ki sirf disha matter karti hai, lambai nahi.

**Compare karne se pehle har closeness ko 9 decimals tak round karo.** Uske baad do barabar hon to chhote number wala note pehle aata hai.

**Shape `(q, k)` ke do arrays return karo**: har sawaal ke liye note numbers, sabse badi closeness pehle, aur unki closeness. Inputs ko mat badalna.
