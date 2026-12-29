**Find the lexicographically smallest list of the numbers `1` to `n`, each used once, that fits `n - 1` marks.** Mark `R` (rise) means the number on the right of a neighbouring pair is bigger than the left one. Mark `F` (fall) means it is smaller.

The smallest list has the smallest possible first number, then the second, and so on. At least one list always exists.

Write the function `smallestOrder(n, marks)` (in Python and C: `smallest_order`) that returns the `n` numbers.
