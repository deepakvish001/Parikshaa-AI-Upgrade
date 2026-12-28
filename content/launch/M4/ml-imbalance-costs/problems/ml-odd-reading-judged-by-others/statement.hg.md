Agra ke ek aloo cold store mein `n` sensor boxes hain. Har box `d` numbers bhejta hai: temperature, nami, gas wagairah. Kharab box alag dikhna chahiye. Par agar ek ajeeb reading khud mean aur spread mein gini jaaye, to wo dono ko apni taraf kheenchti hai aur asal se kam ajeeb dikhti hai. Isliye har box ka faisla sirf **baaki boxes** karte hain.

Row $x_i$ ke liye row $i$ ko **chhod kar** saari rows lo, yaani $n - 1$ rows. Maano $\mu_i$ unka mean hai aur $C_i$ unki covariance matrix, shape `(d, d)`, jisme products ka sum **in rows ki ginti se ek kam**, yaani $n - 2$, se divide hota hai. Row $i$ ka score hai

$$s_i = (x_i - \mu_i)^\top \,(C_i + \lambda I)^{-1}\, (x_i - \mu_i)$$

jahan $\lambda$ diya hua number `ridge` hai, $I$ identity matrix hai, aur $\top$ column ko row bana deta hai. Ridge khud covariance mein judta hai, divide karne ke baad.

**`odd_scores(readings, ridge)` likho.** `readings` whole numbers ka array hai, shape `(n, d)`. `n` scores rows ke kram mein return karo. 30000 tak rows hain, isliye har row ke liye nayi matrix banane aur solve karne ka time nahi hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur results print karta hai.
