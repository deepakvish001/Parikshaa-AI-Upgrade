Among all sets of cans that total exactly `t`, find the one whose index list comes first in dictionary order.

There are `n` cans in a row, filled in order from can `1` to can `n`, and can `i` holds `v[i]` litres. A tanker must get **exactly** `t` litres, using whole cans only.

For each set that totals `t`, list its can numbers in increasing order. Take the list that comes **first in dictionary order**: the smaller first number; if equal, the smaller second number, and so on.

**Return that list of can numbers.**

Write the function `pickCans(n, t, v)` (in Python and C: `pick_cans`) that returns the can numbers in increasing order, or an empty list if no set totals `t`. In C the function writes them into an array and returns how many.
