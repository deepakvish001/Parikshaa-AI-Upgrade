`n` islands lie in a line from west to east. Island `i` is `x[i]` km from the western end, its jetty has height `h[i]`, its boat charges `r[i]` rupees per km, and unloading there costs a fee of `f[i]` rupees.

A load of cargo starts on island `1` and must reach island `n`. It moves in **hops**: the boat of island `j` carries it to any island `i` further east, for `r[j] · (x[i] − x[j]) + f[i]` rupees. A hop is **normal** if `h[i] ≥ h[j]`, that is, the jetty it lands on is not lower. In the whole trip, **at most one** hop may be to a strictly lower jetty.

**Find the smallest total cost of the trip.**

Write the function `cheapestCargo(n, x, h, r, f)` (in Python and C: `cheapest_cargo`) that returns it.
