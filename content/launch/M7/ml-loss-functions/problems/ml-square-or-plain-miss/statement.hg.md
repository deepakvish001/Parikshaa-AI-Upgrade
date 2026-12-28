Pottery class mein ek model har taiyaar pot ki height guess karta hai. **Loss** uske misses ko numbers mein badalta hai, taaki hum bata saken ki guesses kitne kharab hain. Miss $e_i = \text{guess}_i - \text{target}_i$ ho, to ek row ki cost hai

- `square`: $e_i^2$
- `plain`: $|e_i|$

Har row ka ek **weight** $w_i$ bhi hai: wo pot kitna zaroori hai. Row $i$ ki cost uska square ya plain miss guna $w_i$ hai. Phir rows ko teen mein se ek tarike se jodte hain:

- `none`: kuch nahi jodna, saari `n` weighted costs return hoti hain
- `sum`: weighted costs jod di jaati hain
- `mean`: us sum ko **weights ke sum** se divide karte hain, rows ki ginti se nahi

$$\text{mean} = \frac{\sum_i w_i \cdot \text{cost}_i}{\sum_i w_i}$$

**`miss_bill(target, guess, weight, kind, how)` likho.** `target` aur `weight` ka shape `(n,)` hai, lekin `guess` seedha model se `(n, 1)` shape ke column mein aata hai. `kind` aur `how` upar wale words hain. `none` ke liye `n` numbers ka 1-D array return karo, `sum` aur `mean` ke liye ek number. Agar saare weights 0 hon, to mean `0.0` hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
