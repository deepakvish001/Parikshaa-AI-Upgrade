**`close_shelf(stock, med, qty, cap)` likho** jo teen arrays return kare:

1. saari `n` dawaiyon ka raat ka stock,
2. jinka total `0` se neeche tha un dawaiyon ke numbers, badhte order me,
3. jinka total `cap` se upar tha un dawaiyon ke numbers, badhte order me.

`stock[i]` subah dawa `i` ke strips hain (`0` se numbered). Slip `j` dawa `med[j]` me `qty[j]` strips ka badlav karti hai (positive delivery, negative issue); ek dawa ki kai slips ho sakti hain. **Pehle ek dawa ki saari slips uske stock me jodi jaati hain.** Uske baad total theek hota hai: `0` se neeche ho to `0`, `cap` se upar ho to `cap`.

`stock`, `med` aur `qty` `int64` arrays hain. Inhe mat badlo.
