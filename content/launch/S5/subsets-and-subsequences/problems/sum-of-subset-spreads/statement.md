The school's Diwali mela has `n` food stalls. Stall `i` sells a plate for `a[i]` rupees.

The mela committee wants a report on prices. For every **non-empty group** of stalls (any subset of the stalls), they write down the group's **spread**: the price of its costliest plate minus the price of its cheapest plate. A group of one stall has spread 0. Two groups are different if they contain different stalls, even when the prices are the same.

There are `2^n - 1` groups, so the committee only wants one number. **Print the sum of the spreads of all non-empty groups, modulo `10^9 + 7`.**

Write a function `spreadSum(a)` (in Python and C: `spread_sum`). Listing the groups is impossible for `n = 10^5`, so count instead: after sorting the prices, think about the pick/not-pick choices that make a price the **maximum** of a group, and the choices that make it the **minimum**.

The answer must be printed as a number from `0` to `10^9 + 6`. Powers of two must be kept modulo `10^9 + 7` too, and a difference of two such values can be negative: fix it before you print.
