Under range increments of digits that wrap after `9`, report the sum of the digits in a range.

`n` old meters stand in a row, and the last wheel of meter `i` shows one digit `dial[i]`. When a meter records 1 unit, the wheel moves to the next digit, and after `9` it comes back to `0`.

There are `q` events:

- `1 l r k`: every meter from `l` to `r` records `k` units.
- `2 l r`: add up the digits the last wheels of meters `l` to `r` show at this moment.

**Print the total for every event of type 2.**

Write the function `dialSum(n, dial, ops)` (in Python and C: `dial_sum`) that returns the totals in order.
