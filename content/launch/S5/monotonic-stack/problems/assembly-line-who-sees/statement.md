`n` students stand in a line and every student looks to the **right**. Student `i` has height `h[i]`.

Student `i` can **see** student `j` (to the right of `i`) if everybody between them is **strictly shorter than both**. Neighbours always see each other. A student of the **same** height as the shorter of the two blocks the view.

For example, in `5 3 4 4 2 6` the first student (height `5`) sees `3`, the first `4` and `6`, but not the second `4`, because the first `4` blocks it. So the count is 3.

**For every student, print how many students to the right they can see.** The last one sees nobody: `0`.

Write a function `countVisible(h)` (in Python and C: `count_visible`) that returns the counts. Use a **stack of indices**: checking every pair is too slow for `10^5` students.
