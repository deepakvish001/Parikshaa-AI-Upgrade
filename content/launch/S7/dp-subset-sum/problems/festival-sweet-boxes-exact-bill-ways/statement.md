Count the ways to choose boxes so that the bill is exactly `k` rupees.

There are `n` sweet boxes, and box `i` costs `p[i]` rupees. Some boxes are free samples and cost `0`. Each box can be taken at most once.

Two ways are different if some box is taken in one and not in the other, even when the two boxes have the same price. So taking or leaving a free box makes a different way.

**Return the number of ways, modulo `1000000007`.**

Write the function `countBills(n, k, p)` (in Python and C: `count_bills`) that returns it.
