Your mess card stores one number for each of `n` days. The mess sells `20` dishes, numbered `1` to `20`. The number of a day is the sum of `2^(j-1)` over all dishes `j` you took that day (`0` if you took nothing).

Take some days in a row. The stretch is **loyal** if at least one dish was taken on **every** one of its days.

**Find the length of the longest loyal stretch, and the dish that was taken on every day of it.** Several dishes may reach that length, in one stretch or in different ones. Then give the smallest dish number.

Write the function `longestLoyalty(a)` (in Python and C: `longest_loyalty`) that returns the length and the dish.
