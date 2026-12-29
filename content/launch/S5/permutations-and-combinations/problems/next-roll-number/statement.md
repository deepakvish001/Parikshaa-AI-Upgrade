A roll number is a list of `n` numbers. **For each, find the next order of the same numbers in dictionary order.** Compare two orders from the left: at the first place where they differ, the smaller number comes first. For `1 2 3` the orders are `1 2 3`, `1 3 2`, `2 1 3`, `2 3 1`, `3 1 2`, `3 2 1`. So after `2 3 1` comes `3 1 2`.

Numbers can repeat, and each order counts once: for `1 1 2` the orders are `1 1 2`, `1 2 1`, `2 1 1`.

If the roll number is the **last** order, wrap to the **smallest**, the numbers in increasing order.

**Print `next` and the next order, or `wrapped` and the smallest order.**

Write a function `nextOrder(a)` (in Python and C: `next_order`) that changes `a` in place into its next order and returns true, or, if `a` is the last order, changes it into the smallest and returns false. Do not list all the orders: there can be `70000` numbers.
