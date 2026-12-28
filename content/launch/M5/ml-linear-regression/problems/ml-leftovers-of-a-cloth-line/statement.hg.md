Ek darzi bachche ki height se school uniform ka kapda ek seedhi line se andaza karta hai. Line tumhe di hui hai:

$$\text{guess}_i = \text{slope} \cdot x_i + \text{intercept}$$

Yahan $x_i$ ek bachche ki height hai aur $y_i$ wo kapda jo sach mein laga. Jo line nahi samjha paayi, wo us bachche ka **leftover** hai:

$$r_i = y_i - \text{guess}_i$$

Positive leftover ka matlab hai ki andaze se zyada kapda laga; negative ka matlab kam laga.

**`leftovers(x, y, slope, intercept)` likho.** `x` aur `y` barabar lambai ke 1-D arrays hain, poore numbers ke. Teen cheezein isi kram mein return karo:

1. leftovers ke squares ka sum, $\sum r_i^2$;
2. **sabse kharab** andaze ki row: jiska leftover 0 se sabse door hai, kisi bhi taraf. Rows `0` se gini jaati hain. Agar kai rows barabar door hon, to unmein se **pehli** lo;
3. us row ka leftover, apne sign ke saath.

Line ya inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
