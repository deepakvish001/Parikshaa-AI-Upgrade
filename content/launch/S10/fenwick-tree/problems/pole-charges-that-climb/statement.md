A new power line runs along `n` poles. The board's work orders put charges on the poles, and the charge grows with distance. An order `1 l r a d` puts `a` rupees on pole `l`, `a + d` rupees on pole `l+1`, `a + 2d` on pole `l+2`, and so on up to pole `r`. Charges of different orders add up.

A message `2 i` asks: **how many rupees are on pole `i` right now?**

Write the function `poleCharges(n, ops)` (in Python and C: `pole_charges`) that returns the answers of all messages of type 2, in order.
