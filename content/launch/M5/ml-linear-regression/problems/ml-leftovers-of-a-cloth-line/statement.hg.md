Naapo ki diya gaya seedhi line wala guess, bachche ki height se uniform ke kapde ka, kya samjha nahi paata:

$$\text{guess}_i = \text{slope} \cdot x_i + \text{intercept}$$

$x_i$ bachche ki height hai aur $y_i$ asli laga kapda. **Leftover** (residual) hai

$$r_i = y_i - \text{guess}_i$$

Positive leftover matlab guess se zyada kapda laga; negative matlab kam.

**`leftovers(x, y, slope, intercept)` likho.** `x` aur `y` barabar lambai ke poore numbers ke 1-D arrays hain. **Teen cheezein isi kram mein return karo:**

1. squared leftovers ka jod, $\sum r_i^2$;
2. **sabse kharab** guess ki row: jiska leftover 0 se sabse door ho, kisi bhi taraf. Rows `0` se gini jaati hain. Kai barabar door hon to **pehli** lo;
3. us row ka leftover, sign ke saath.

Line ya inputs mat badalna.
