A printing press has `n` orders waiting in a line. Order `i` needs paper of width `h[i]` and earns `w[i]` rupees.

The owner accepts some orders (at least one) and prints them **in their line order**. The roller must be set to the width of each order. Between two accepted orders that are next to each other in the printing sequence:

- making the roller wider costs `U` rupees for every millimetre;
- making it narrower costs `D` rupees for every millimetre.

Setting the roller for the first accepted order is free.

**Find the largest total: the money earned minus the money spent on the roller.**

Write the function `bestEarning(n, U, D, h, w)` (in Python and C: `best_earning`) that returns this number.
