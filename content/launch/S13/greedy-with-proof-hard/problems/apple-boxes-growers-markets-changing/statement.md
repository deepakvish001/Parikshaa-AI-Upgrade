**Find the largest number of apple boxes that can reach the markets, at the start and after each of `q` changes.** There are `n` growers and `m` markets.

- Grower `i` has `r_i` boxes.
- Market `j` takes at most `c_j` boxes in all.
- **Each grower may send at most `w` boxes to the same market.**

Every grower can send to every market, and boxes can stay at home. One change makes one `r_i` or one `c_j` larger or smaller by exactly `1`. Changes stay.

Write `mostBoxes(w, growers, markets, changes)` (in Python and C: `most_boxes`) that returns the `q + 1` numbers.
