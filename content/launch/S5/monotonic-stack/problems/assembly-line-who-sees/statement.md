At the morning assembly of Vidya Niketan school, `n` students of class 6 stand in one line. The line runs from left to right, and the stage is at the right end, so every student looks to the **right**. Student `i` has height `h[i]`.

Student `i` can **see** student `j` (with `j` to the right of `i`) if everybody standing between them is **strictly shorter than both** of them. Two neighbours always see each other. A student of the **same** height as the shorter of the two blocks the view.

For example, in the line `5 3 4 4 2 6`, the first student (height `5`) sees `3`, then the first `4` (the `3` between them is shorter than both), and then `6` (everybody between is shorter than `5`). She does not see the second `4`: the first `4` stands between, and it is not shorter than `4`. So she sees 3 students.

**For every student, print how many students to the right they can see.** The last student sees nobody: print `0`.

Write a function `countVisible(h)` (in Python and C: `count_visible`) that returns the counts. Use a **stack of indices**: checking every pair is too slow for `10^5` students.
