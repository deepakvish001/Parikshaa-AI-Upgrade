A team bus has `n` seats in a row, and each seat gets a different number from `1` to `n`. The manager lost the list but kept `n - 1` marks, one for each pair of neighbouring seats. Mark `R` (rise) means the right seat has a bigger number than the left one. Mark `F` (fall) means the right seat has a smaller one.

**Find the lexicographically smallest list of seat numbers that fits all marks.** This is the list whose first number is as small as possible, then the second, and so on. At least one list always exists.

Write the function `smallestOrder(n, marks)` (in Python and C: `smallest_order`) that returns the `n` numbers.
