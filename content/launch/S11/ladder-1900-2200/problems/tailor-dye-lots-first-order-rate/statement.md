A tailor has `n` orders in a fixed line. Order `i` has `m[i]` metres of cloth, and the dyer has quoted a rate of `r[i]` rupees per metre on its slip.

The tailor sends the orders to the dyer in **lots**. A lot is a group of neighbouring orders of the line, at most `K` of them, and every order goes into exactly one lot.

For each lot the dyer charges a fixed `F` rupees, plus the rate of the **first order of that lot** for **every metre** of the whole lot. The rates on the other slips of the lot do not matter.

**Find the smallest total amount to dye all the orders.**

Write the function `minDyeCost(n, K, F, m, r)` (in Python and C: `min_dye_cost`) that returns this amount.
