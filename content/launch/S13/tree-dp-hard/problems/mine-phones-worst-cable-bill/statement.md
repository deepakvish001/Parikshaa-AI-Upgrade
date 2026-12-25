A coal mine has `n` chambers. Chamber `1` is at the bottom of the lift. For every other chamber `i`, one tunnel of `w_i` metres joins it to chamber `p_i`, so there is exactly one route between any two chambers.

You put phones in **exactly** `2m` different chambers. A phone in chamber `i` is worth `a_i` rupees to the mine.

Then a contractor joins the phones in `m` pairs. Every phone is in exactly one pair, and each pair gets its own cable along the only route between its two chambers. He is paid 1 rupee for every metre of cable, so **he** chooses the pairs, and he chooses them so that the total length of cable is as large as possible. Many cables may lie in one tunnel, and each of them is paid in full.

**Find the largest profit: the worth of the phones minus the contractor's bill.** The profit may be negative.

Write the function `bestProfit(n, m, up, w, a)` (in Python and C: `best_profit`) that returns it.
