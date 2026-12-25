A hostel mess has `n` milk pots. Pot `i` holds exactly `a[i]` litres. The cook wants one **scoop** of a whole number of litres `g` that fills every pot exactly, using a whole number of scoops. So `g` must divide every pot size.

The **GCD** (greatest common divisor) of some numbers is the biggest number that divides all of them.

The cook may replace **at most one** pot with a new pot of any whole size from `1` to `10^9` litres. Changing a pot of `x` litres into one of `y` litres costs `|x - y|`.

**Find the biggest scoop size `g` that is possible, and then the smallest cost that gives this `g`.**

Write the function `bestScoop(a)` (in Python and C: `best_scoop`) that returns `g` and the cost.
