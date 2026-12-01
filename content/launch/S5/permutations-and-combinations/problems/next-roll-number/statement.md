At Vidya Niketan the exam office writes each roll number as a list of `n` numbers, for example `2 3 1`. For the new term, Mr. Iyer of the office gives every student a new roll number made of **the same numbers in a new order**: the next order in dictionary order.

**Dictionary order.** Compare two orders from the left. The first place where they differ decides: the order with the smaller number there comes first. For the numbers `1 2 3` the orders are, from first to last: `1 2 3`, `1 3 2`, `2 1 3`, `2 3 1`, `3 1 2`, `3 2 1`.

So the next roll number after `2 3 1` is `3 1 2`. Numbers can repeat; then an order is counted once. For `1 1 2` the orders are `1 1 2`, `1 2 1`, `2 1 1`.

If the roll number is already the **last** order (like `3 2 1`), there is no next one. Then Mr. Iyer starts again from the **smallest** order, the numbers in increasing order (`1 2 3`).

**For every roll number, print `next` and the next order, or, if it was the last order, print `wrapped` and the smallest order.**

Write a function `nextOrder(a)` (in Python and C: `next_order`) that changes the array `a` in place into its next order and returns true, or, if `a` is the last order, changes it into the smallest order and returns false. Do not list all the orders: a roll number can have up to `70000` numbers.
