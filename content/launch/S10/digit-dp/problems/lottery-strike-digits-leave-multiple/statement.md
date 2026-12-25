A lottery has tickets `1` to `N`, and a lucky number `k`. A ticket owner may **strike out any digits** of the ticket, or none. The digits that stay keep their order and are read as a number.

The ticket is **lucky** if its owner can make a **positive** number that is divisible by `k`. A result like `0` or `00` is not positive and does not count. A result like `05` is read as 5.

**How many tickets from 1 to N are lucky?**

Write the function `countLucky(n, k)` (in Python and C: `count_lucky`).
