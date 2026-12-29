Cables are laid one by one between `n` junction boxes. After each one, split all cables laid so far into a **day shift** and a **night shift** as evenly as possible.

- Cable `i` joins boxes `u_i` and `v_i`.
- Every cable goes to exactly one of the two shifts.
- The **unfairness of a box** is the difference between the number of its day cables and its night cables (never negative).
- The unfairness of the pad is the sum over all boxes.

**After each new cable, find the smallest possible unfairness of the pad with all cables laid so far.** Each time you may choose the shifts of all these cables afresh.

Write the function `shiftGaps(n, cables)` (in Python and C: `shift_gaps`) that returns the `m` answers in order.
