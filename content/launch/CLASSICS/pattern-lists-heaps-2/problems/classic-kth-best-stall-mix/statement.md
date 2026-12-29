Find the k-th largest among the sums of all possible choices of `n` numbers. Stall `i` is expected to make `profit[i]` rupees, and a negative value means a loss.

A **mix** is any choice of stalls, and its value is the sum of their profits. Choosing **no stall at all is also a mix, with value 0**.

There are `2^n` mixes. Write their values from largest to smallest. Two different mixes with the same value are written **both**.

**Find the k-th value in this list.**

Write the function `kthLargestSum(profit, k)` (in Python and C: `kth_largest_sum`) that returns it.
