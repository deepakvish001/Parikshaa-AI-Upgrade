A chemistry department has `m` locked cupboards with beakers. Cupboard `j` holds `s[j]` beakers. Before the practical exam the department may buy more beakers and put them into the cupboards. One more beaker in cupboard `j` costs `p[j]` rupees. The price is different for each cupboard, because each one holds its own size of beaker. Any number of beakers can be bought for any cupboard.

There are `k` chemists. Chemist `i` needs `q[i]` beakers, and has keys to some of the cupboards. The beakers of a chemist can come from any of the cupboards that the chemist can open, in any mix. A beaker is used by one chemist only.

**Find the smallest number of rupees to spend so that every chemist gets all the beakers needed.**

Write the function `cheapestBeakers(stock, price, keys, need)` (in Python and C: `cheapest_beakers`) that returns this number.
