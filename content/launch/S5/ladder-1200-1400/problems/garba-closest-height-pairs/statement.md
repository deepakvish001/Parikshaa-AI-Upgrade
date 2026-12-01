It is Navratri, and the students of a school in Vadodara practise garba every evening. Dholakia ma'am lines up `n` students in one row, numbered `1` to `n` from left to right. Student `i` is `h[i]` centimetres tall. Partners dance best when their heights are close, so she forms pairs like this:

- Among all students who are **next to each other** in the row right now, she finds the two with the **smallest difference in height**. If several neighbouring pairs have the same smallest difference, she takes the **leftmost** one.
- That pair leaves the row to dance. The row **closes up**: the students on both sides of the gap are now neighbours.
- She repeats this while at least two students are left in the row.

**Print the pairs in the order they are formed.** For each pair, print the two student numbers, the smaller first. If `n` is odd, one student is left without a partner and is not printed.

Write the function `partnerPairs(h)` (in Python and C: `partner_pairs`). The row can have `10^5` students, so looking over the whole row again before every pair is too slow.
