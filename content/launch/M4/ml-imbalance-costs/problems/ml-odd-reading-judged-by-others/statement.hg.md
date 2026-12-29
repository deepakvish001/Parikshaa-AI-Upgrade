Har sensor box kitna ajeeb hai, ye **baaki saare** boxes se tulna karke score karo, taaki wild reading mean aur spread ko apni taraf kheench kar chhup na sake.

Row $x_i$ ke liye row $i$ ko **chhodkar** saari rows lo, yaani $n - 1$ rows. $\mu_i$ unka mean hai aur $C_i$ unka covariance matrix, shape `(d, d)`, jisme products ke jod ko **in rows ki ginti se ek kam**, $n - 2$, se bhaag diya jaata hai. Row $i$ ka score hai

$$s_i = (x_i - \mu_i)^\top \,(C_i + \lambda I)^{-1}\, (x_i - \mu_i)$$

jahan $\lambda$ diya gaya number `ridge` hai, $I$ identity matrix, aur $\top$ column ko row banata hai. Ridge bhaag ke baad seedhe covariance mein judta hai.

**`odd_scores(readings, ridge)` likho.** `readings` poore numbers ka array hai, shape `(n, d)`. Rows ke kram mein **`n` scores return karo**. 30000 rows tak ho sakti hain, isliye har row ke liye naya matrix banakar solve karne ka time nahi. Inputs mat badalna.
