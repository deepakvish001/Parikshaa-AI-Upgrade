Print `n` jobs in order with two ink drums at the smallest total refill cost.

- Each drum holds one colour at a time. Colours are `1` to `k`. Both drums are empty at the start.
- Jobs are done **in the given order**. Job `i` needs colour `a[i]` to be in one of the drums.
- Putting colour `c` into a drum (empty or holding another colour) costs `w[c]` rupees. You choose the drum. Old ink is thrown away.

**Find the smallest total cost of printing all the jobs.**

Write the function `minInkCost(n, k, a, w)` (in Python and C: `min_ink_cost`) that returns this number.
