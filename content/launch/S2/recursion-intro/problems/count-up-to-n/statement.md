Children of class 3 count off in a line. You get `n`, the number of children. **Print the numbers from 1 to `n` in increasing order, on one line, separated by single spaces.**

Write it with one recursive function and no loop:

- `countUp(n)` adds the numbers 1, 2, ..., `n` to the output, in this order.
- The base case is `n = 0`: counting up to 0 says nothing.
- In the recursive case, first call `countUp(n - 1)`, then add `n`.

There is always at least one child, so the line is never empty. The recursion goes at most 5000 calls deep.
