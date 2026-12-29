There are `n` milk pots, pot `i` holding exactly `a[i]` litres. A **scoop** of a whole number of litres `g` must fill every pot exactly in whole scoops, so `g` must divide every pot size.

You may replace **at most one** pot with a pot of any whole size from `1` to `10^9` litres. Changing `x` litres into `y` litres costs `|x - y|`.

**Find the biggest possible `g`, and then the smallest cost that gives this `g`.**

The **GCD** (greatest common divisor) of some numbers is the biggest number that divides all of them.

Write the function `bestScoop(a)` (in Python and C: `best_scoop`) that returns `g` and the cost.
