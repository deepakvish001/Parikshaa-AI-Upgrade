Heights of `n` students are in micrometres (1 millimetre is 1000 micrometres, so 1.65 metres reads 1650000). Sorted in increasing order and numbered from 1, the **lower median** is at position `(n + 1) / 2`, rounded down (the smaller middle for even `n`). A student of height `h` goes to the middle row if `|h - m| ≤ d`, where `m` is the lower median. Exactly `d` away **counts**, and so does the median student.

**For each wing, print the lower median and the number of students in the middle row.**

Write two functions:

- `lowerMedian(a)` (in Python and C: `lower_median`; in C it also takes `n`) returns the lower median using **quickselect** with a **random pivot**. It may reorder `a`.
- `countWithin(a, m, d)` (in Python and C: `count_within`; in C it also takes `n`) returns how many heights are at most `d` from `m`.

Some wings are sorted, reversed, tallest first then sorted, or all equal. Quickselect must stay fast on all of them.
