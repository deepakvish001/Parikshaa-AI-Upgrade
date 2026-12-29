Grey photo ko Gaussian se blur karo aur sharp wali mein milao.

`img` float array `(H, W)` hai. `u` rows aur `v` columns door wale padosi ko weight $g_u \cdot g_v$ milta hai, `u`, `v` `-r` se `r`:

$$r = ⌈3\sigma⌉, \quad g_k = \frac{e^{-k^2 / (2\sigma^2)}}{\sum_{j=-r}^{r} e^{-j^2 / (2\sigma^2)}}$$

($r$, $3\sigma$ ko upar round karke). Weights `g` ka sum 1 hai.

**Photo ke bahar** border pixel par mirror karo, use dobara nahi: row `a b c` aage `... c b | a b c | b a b c ...` chalti hai. `r` photo se bada ho to mirror aata jaata rehta hai. Ek pixel wala axis use dohraata hai.

Strength $s$, 0 se 1:

$$\text{out} = (1 - s) \cdot \text{img} + s \cdot \text{blur}$$

**`soft_focus(img, sigma, s)` likho.** `(H, W)` return karo. Round mat karo, aur `img` ko mat badalna.
