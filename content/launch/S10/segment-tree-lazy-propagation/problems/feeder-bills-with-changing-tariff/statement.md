Track bills that grow with time, and collect the unpaid total from a range.

There are `n` feeders, and feeder `i` draws a steady `power[i]` kW. The **tariff** is the price in rupees of 1 kW for 1 hour, the same for all. At the start the tariff is `1` and every bill is zero.

There are `q` events, in order:

- `1 l r v`: every feeder from `l` to `r` now draws `v` kW.
- `2 c`: the tariff becomes `c` rupees.
- `3 h`: `h` hours pass. Each bill grows by present power · present tariff · `h`.
- `4 l r`: **find the total unpaid bills of feeders `l` to `r`.** They are paid, so those bills become zero.

Only event 3 adds money to bills. A change of power or tariff never changes hours already passed.

Write the function `dueBills(n, power, ops)` (in Python and C: `due_bills`) that returns the amount collected at each event of type 4.
