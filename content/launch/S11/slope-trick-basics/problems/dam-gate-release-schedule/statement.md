A dam holds `s` units of water, and you plan `n` days. On day `i`, first `r_i` units flow in. Then you release any whole number `w_i ≥ 0`, not more than what the dam holds. After the release, at most `c_i` units may stay in the dam. **Find the smallest total cost.**

- The farms want `d_i` units on day `i`.
- Every unit that `w_i` is **short** of `d_i` costs `q_i` rupees.
- Every unit that `w_i` is **above** `d_i` costs `p_i` rupees.
- Water left after day `n` costs nothing.

Write the function `damCost(s, r, d, c, p, q)` (in Python and C: `dam_cost`) that returns this cost.
