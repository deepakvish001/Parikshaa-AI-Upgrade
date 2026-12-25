A family is at the Diwali mela. They have a table `stalls` with one row for each food stall and the columns `code`, `price`, `wait` (minutes in the queue) and `coupon` (`1` if they hold a free coupon for that stall, else `0`).

A stall is good for them if its `price` is at most `budget` **and** its `wait` is at most `max_wait`. A stall with a coupon is good too, **whatever** its price and wait are.

**Write the function `pick_stalls(stalls, budget, max_wait)`.** Return the rows of the good stalls, in the same order as in the table. If no stall is good, return an empty table.

The program reads many test cases, calls your function once for each and prints the codes.
