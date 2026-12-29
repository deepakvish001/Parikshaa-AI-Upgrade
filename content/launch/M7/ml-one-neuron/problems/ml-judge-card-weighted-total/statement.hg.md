Marks ki har row ke liye ek neuron ka output nikaalo: weighted sum plus bias.

Marks $x_1, \dots, x_d$ wali ek row ke liye:

$$z = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

Yahan $d$ row ke marks ki ginti hai, $w_j$ mark number $j$ ka **weight** hai (negative bhi ho sakta hai), $b$ **bias** hai aur $z$ total.

**`card_totals(X, w, b)` likho.** `X` `(n, d)` shape ka whole numbers ka array hai, har card ki ek row. `w` `(d,)` shape ka float array hai aur `b` float.

**Return karo** `(n,)` shape ka array: har card ka total, rows ke order mein.
