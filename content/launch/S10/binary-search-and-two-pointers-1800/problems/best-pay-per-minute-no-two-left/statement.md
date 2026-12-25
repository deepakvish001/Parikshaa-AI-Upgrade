A porter sees a row of `n` sacks. Carrying sack `i` pays `w[i]` rupees and takes `t[i]` minutes. He may choose which sacks to carry, but the shop has one rule: **two neighbouring sacks cannot both be left behind**. He must carry at least one sack.

His **rate** is the total rupees divided by the total minutes of the sacks he carries.

**Find the best rate, in paise per minute, rounded down.** That is, print the largest whole number `r` such that some allowed choice has `100 × rupees ≥ r × minutes`.

Write the function `bestRate(n, w, t)` (in Python and C: `best_rate`) that returns `r`.
