Binary cross-entropy loss seedha logits se nikaalo, positive rows par weight ke saath.

**`yes_no_bill(logit, label, yes_weight)` likho.**

- `logit`: `(n,)` shape ka float array, raw outputs $z$.
- `label`: `(n,)` shape ka float array, sach $y$, 1 ya 0.
- `yes_weight`: number $c$, $y = 1$ wali rows ka weight.

"Yes" ka chance hai

$$p = \frac{1}{1 + \exp(-z)}$$

aur ek row ka loss

$$\text{loss} = -c \cdot y \cdot \log(p) - (1 - y) \cdot \log(1 - p)$$

**Return karo** `n` losses ka array, aur unka mean. Mean `n` se divide hota hai, weights se nahi.

Logits size mein 1000 tak jaate hain. Wahan `exp` overflow ho sakta hai aur `p` round hokar bilkul 0 ya 1 ban sakta hai, jabki asli loss ek aam number hai: $z = -1000$ aur $y = 1$ ke liye wo $1000 \cdot c$ hai. Jawab wahan bhi sahi hona chahiye. Inputs ko mat badalna.
