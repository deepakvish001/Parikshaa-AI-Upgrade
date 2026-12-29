Count the ways to make exactly `s` rupees of postage from the stamps in a drawer, modulo `1000000007`.

- There are `n` kinds. Kind `i` is worth `value[i]` rupees, and only `stock[i]` of them are left.
- For each kind choose a number from `0` to its stock.
- Order does not matter: two ways differ only if **some kind is used a different number of times**.
- Two kinds are different even if they are worth the same.

**Return the number of ways modulo `1000000007`.**

Write the function `countPostage(s, value, stock)` (in Python and C: `count_postage`) that returns the count.
