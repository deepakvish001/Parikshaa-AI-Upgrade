A dairy farm has `n` full milk cans in a row. Can `1` was filled first and can `n` last. Can `i` holds `v[i]` litres. A tanker must be loaded with **exactly** `t` litres, using whole cans only.

Old milk should leave first. So among all sets of cans that total `t`, list the can numbers of each set in increasing order, and take the list that comes **first in dictionary order**: the one with the smaller first number; if equal, the smaller second number, and so on.

**Find that list of cans.**

Write the function `pickCans(n, t, v)` (in Python and C: `pick_cans`) that returns the can numbers in increasing order, or an empty list if no set totals `t`. In C the function writes them into an array and returns how many.
