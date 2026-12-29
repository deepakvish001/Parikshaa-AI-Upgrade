**Find the fewest rupees to spend so that every chemist gets all the beakers needed.** There are `m` locked cupboards; cupboard `j` holds `s[j]` beakers. You may buy any number of extra beakers for any cupboard, at `p[j]` rupees each in cupboard `j`. The price is different for each cupboard.

There are `k` chemists. Chemist `i` needs `q[i]` beakers and has keys to some cupboards. Those beakers can come from any of the cupboards the chemist can open, in any mix. A beaker is used by only one chemist.

Write `cheapestBeakers(stock, price, keys, need)` (in Python and C: `cheapest_beakers`) that returns this number.
