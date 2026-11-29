Every morning the students of a school in Bhopal stand in one long line for the assembly. Sir writes down their roll numbers from the **front** of the line to the **back**.

Today the PT sir wants a new drill. He cuts the line into **groups of `k` students**, starting from the front: the first `k` students are group 1, the next `k` are group 2, and so on. The last group may have **fewer than `k` students**. Then every group, the short one too, **turns around**: in each group, the last student comes to the front of the group and the first goes to its back. The groups themselves stay in their places.

**Print the roll numbers of the line, from the front to the back, after every group has turned around.**

Write the function `reverseBlocks(a, k)`. It gets the array `a` of roll numbers and changes it **in place**. A helper `reverseRange(a, left, right)` that reverses only the boxes from `left` to `right` with two pointers will make it short. The program around it prints `a` after your function, on one line with single spaces.

If `k` is bigger than the number of students, the whole line is one group. If `k = 1`, nobody moves.
