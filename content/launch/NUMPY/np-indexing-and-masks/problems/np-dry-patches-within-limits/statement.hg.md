Ek farm apne khet ki mitti ki nami ek grid `field` mein rakhta hai, jisme `h` rows aur `w` columns hain. Pump controller ek rectangular plot par kaam karta hai: rows `r1` se `r2` aur columns `c1` se `c2`, ginti `1` se, dono ends shamil.

Us plot ke andar, `lo` se chhoti har value `lo` ban jaaye aur `hi` se badi har value `hi` ban jaaye.

**`settle_plot(field, r1, r2, c1, c2, lo, hi)` likho** jo `field` ko hi badle aur `int` mein bataye ki kitne cells ko nayi value mili.

`field` two-dimensional `int64` array hai. Plot ke bahar ke cells waise hi rahne chahiye. Function ke aas paas ka program returned number aur phir aapka badla hua poora `field` print karta hai.
