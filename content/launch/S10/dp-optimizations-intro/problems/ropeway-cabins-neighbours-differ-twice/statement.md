Pick one cabin offer for every station at the smallest total cost.

- There are `n` stations. Station `i` has `count[i]` offers, each with a paint `colour`, a motor `maker` and a `cost`.
- The cabins of two neighbouring stations must have **different colours and also different makers**. Other stations may repeat anything.

**Find the smallest total cost of one offer per station**, or print `-1` if it cannot be done.

Write the function `cheapestLine(n, count, colour, maker, cost)` (in Python and C: `cheapest_line`). The offers come one after another in `colour`, `maker` and `cost`: first the `count[0]` offers of the first station, then those of the next.
