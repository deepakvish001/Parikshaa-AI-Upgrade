A lottery sells tickets numbered `0, 1, 2, …, N`, in this order. The **weight** of a ticket is the sum of its digits.

A pair of tickets `(x, y)` is called an **upset** if `x < y` but the weight of `x` is **strictly larger** than the weight of `y`. So the ticket sold earlier is the heavier one.

**Count the upset pairs with `0 ≤ x < y ≤ N`**, modulo `1000000007`.

`N` can be very large, so it is given as a string. Write the function `countUpsets(n)` (in Python and C: `count_upsets`) that returns the count.
