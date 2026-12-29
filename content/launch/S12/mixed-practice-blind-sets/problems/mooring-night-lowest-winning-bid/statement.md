**For every boat `i`, find its border `c[i]`.**

- A jetty holds **one boat each night**, on nights `1, 2, 3, ...`.
- Boat `i` can moor on any one night up to night `d[i]`, and offers `v[i]` rupees for it.
- Nights are given out so that the **total money is as large as possible**. A boat may get no night.
- Change only the offer of one boat `i`, to some amount `y ≥ 0`. The border `c[i]` is such that: if `y > c[i]`, boat `i` gets a night in every best plan; if `y < c[i]`, it gets a night in no best plan.
- If boat `i` gets a night in every best plan for every `y > 0`, the border is `0`. The other boats keep their offers.

Write the function `lowestBids(n, d, v)` (in Python and C: `lowest_bids`) that returns the `n` borders.
