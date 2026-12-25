Hospital ki pharmacy mein `n` dawaiyan hain, `0` se numbered. `stock[i]` subah dawa `i` ke strips ki ginti hai. Din mein `k` slips aati hain: slip `j` kehti hai ki dawa `med[j]` mein `qty[j]` strips ka badlav hua (positive matlab delivery, negative matlab issue). Ek dawa ki kai slips ho sakti hain.

Raat ko **pehle ek dawa ki saari slips uske subah ke stock mein jodi jaati hain**. Uske baad hi total theek hota hai: `0` se neeche ho to `0`, aur `cap` (shelf ka size) se upar ho to `cap`.

**`close_shelf(stock, med, qty, cap)` likho** jo teen arrays return kare:

1. saari `n` dawaiyon ka raat ka stock,
2. un dawaiyon ke numbers, badhte order mein, jinka total `0` se neeche tha,
3. un dawaiyon ke numbers, badhte order mein, jinka total `cap` se upar tha.

`stock`, `med` aur `qty` `int64` arrays hain. Inhe badlo mat.
