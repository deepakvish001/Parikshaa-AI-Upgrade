**Find the length of the longest loyal stretch, and the dish that was taken on every day of it.** Write the function `longestLoyalty(a)` (in Python and C: `longest_loyalty`) that returns the length and the dish.

There are `n` days and `20` dishes numbered `1` to `20`. A day's number is the sum of `2^(j-1)` over all dishes `j` taken that day (`0` if none). Some days in a row are **loyal** if at least one dish was taken on **every** one of them. If several dishes reach the longest length, in one stretch or in different ones, give the smallest dish number.
