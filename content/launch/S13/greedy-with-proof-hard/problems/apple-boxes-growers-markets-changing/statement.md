In a valley near Shimla, `n` growers send apple boxes to `m` markets. Grower `i` has `r_i` boxes. Market `j` takes at most `c_j` boxes in all.

To be fair, there is one more rule: **each grower may send at most `w` boxes to the same market.** Every grower can send to every market, and boxes can stay at home.

The numbers change `q` times. One change makes one `r_i` or one `c_j` larger or smaller by exactly `1`. The changes stay.

**Find the largest number of boxes that can reach the markets, at the start and after every change.**

Write the function `mostBoxes(w, growers, markets, changes)` (in Python and C: `most_boxes`) that returns the `q + 1` numbers.
