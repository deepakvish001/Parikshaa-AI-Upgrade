Weighted squared ya absolute error loss nikaalo, rows ko jodne ke chune hue tareeke se.

**`miss_bill(target, guess, weight, kind, how)` likho.**

- `target`, `weight`: shape `(n,)`. `weight` mein $w_i$ hai, har row kitni zaroori hai.
- `guess`: shape `(n, 1)`, ek column, seedha model se.
- `kind`: `square` ya `plain`.
- `how`: `none`, `sum` ya `mean`.

Miss $e_i = \text{guess}_i - \text{target}_i$ ho, to row ki cost `square` mein $e_i^2$ aur `plain` mein $|e_i|$ hai, $w_i$ se multiply ki hui.

- `none`: saari `n` weighted costs return karo
- `sum`: weighted costs jodi jaati hain
- `mean`: wo sum **weights ke sum** se divide hota hai, rows ki ginti se nahi

$$\text{mean} = \frac{\sum_i w_i \cdot \text{cost}_i}{\sum_i w_i}$$

**Return karo** `none` ke liye `n` numbers ka 1-D array, aur `sum` aur `mean` ke liye ek number. Saare weights 0 hon to mean `0.0` hai. Inputs ko mat badalna.
