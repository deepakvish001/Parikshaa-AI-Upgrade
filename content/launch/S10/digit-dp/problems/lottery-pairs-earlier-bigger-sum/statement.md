A lottery sells tickets numbered `0, 1, 2, …, N`. Count pairs of them where the smaller number has the larger digit sum.

- The **weight** of a number is the sum of its digits.
- A pair `(x, y)` is an **upset** if `x < y` but the weight of `x` is **strictly larger** than the weight of `y`.

**Count the upset pairs with `0 ≤ x < y ≤ N`**, modulo `1000000007`.

`N` can be very large, so it is given as a string. Write the function `countUpsets(n)` (in Python and C: `count_upsets`) that returns the count.
