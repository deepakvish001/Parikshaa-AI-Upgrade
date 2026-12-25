A launch pad has `n` junction boxes. Cables are laid between them one by one; cable `i` joins boxes `u_i` and `v_i`. Every cable must be given to the **day shift** or to the **night shift** to maintain.

The **unfairness of a box** is the difference between the number of its day cables and the number of its night cables (never negative). The unfairness of the pad is the sum over all boxes.

**After each new cable, find the smallest possible unfairness of the pad with all cables laid so far.** Each time you may choose the shifts of all these cables afresh.

Write the function `shiftGaps(n, cables)` (in Python and C: `shift_gaps`) that returns the `m` answers in order.
