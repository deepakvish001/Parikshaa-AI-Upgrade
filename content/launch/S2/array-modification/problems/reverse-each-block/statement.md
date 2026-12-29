**Cut a list into groups of `k` from the front, reverse each group, and print the list.**

The numbers are roll numbers from the **front** of a line to the **back**. The first `k` students are group 1, the next `k` group 2, and so on. The last group may have **fewer than `k`**. Every group, the short one too, turns around; the groups stay in their places.

Write the function `reverseBlocks(a, k)`. It gets the array `a` and changes it **in place**. A helper `reverseRange(a, left, right)` that reverses only the boxes from `left` to `right` with two pointers will make it short. The surrounding program prints `a` afterwards on one line with single spaces.

If `k` is bigger than the number of students, the whole line is one group. If `k = 1`, nobody moves.
