`n` students stand in a row, numbered `1` to `n` from left to right, and student `i` is `h[i]` centimetres tall. Form pairs like this:

- Among all students who are **next to each other** right now, take the two with the **smallest difference in height**. On a tie, take the **leftmost** pair.
- That pair leaves the row. The row **closes up**: the students on both sides of the gap are now neighbours.
- Repeat while at least two students are left.

**Print the pairs in the order they are formed**, each as two student numbers, the smaller first. If `n` is odd, the student left without a partner is not printed.

Write the function `partnerPairs(h)` (in Python and C: `partner_pairs`). The row can have `10^5` students, so looking over the whole row again before every pair is too slow.
