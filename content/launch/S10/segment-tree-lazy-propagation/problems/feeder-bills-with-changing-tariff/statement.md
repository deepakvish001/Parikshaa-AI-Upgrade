A distribution company supplies `n` feeders. Feeder `i` draws a steady `power[i]` kW. The **tariff** is the price in rupees of 1 kW for 1 hour, the same for all feeders. At the start the tariff is `1` and every bill is zero.

Then `q` events happen in order:

- `1 l r v`: every feeder from `l` to `r` now draws `v` kW.
- `2 c`: the tariff becomes `c` rupees.
- `3 h`: `h` hours pass. Each feeder's bill grows by its present power · the present tariff · `h`.
- `4 l r`: the collector visits feeders `l` to `r`. **Find the total of their unpaid bills.** They pay it, so their bills become zero.

Only event 3 adds money to bills. A change of power or tariff never changes hours that have already passed.

Write the function `dueBills(n, power, ops)` (in Python and C: `due_bills`) that returns the amount collected at each event of type 4.
