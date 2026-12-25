A dam officer at Ujani plans `n` days. The dam holds `s` units of water now. On day `i`, first `r_i` units flow in from the river. Then the officer releases any whole number of units `w_i ≥ 0`, but not more than what the dam holds. After the release, at most `c_i` units may stay in the dam.

The farms downstream want `d_i` units on day `i`. Every unit that `w_i` is **short** of `d_i` costs `q_i` rupees of crop loss. Every unit that `w_i` is **above** `d_i` costs `p_i` rupees of flood damage. Water left after day `n` costs nothing.

**Find the smallest total cost.**

Write the function `damCost(s, r, d, c, p, q)` (in Python and C: `dam_cost`) that returns this cost.
