Every morning the students of class 7B stand in one line for the school assembly. Each student only remembers who stands **right behind** them. Students are numbered `1` to `n`, and each one has a roll number. The student numbers are only labels: the line can be in any order.

`h` is the student at the front. For every student `i`, `next[i]` is the student right behind `i`, or `0` if `i` is the last.

For the march past, PT sir wants two groups. Count the **places** along the line from the front: the student at the front is at place 1, the one behind at place 2, and so on. The students at places 1, 3, 5, … must come first, then the students at places 2, 4, 6, …. Inside each group, the students keep their old order.

**For each line, print the roll numbers of the students in the new order, from the front to the back.**

Write a function `regroup(nxt, head)` that makes the new line **only by changing the `next` links**, with `O(1)` extra memory (a few variables, or a couple of spare array slots), and returns the student at the front of the new line. You may build real nodes with pointers or references, or work on the arrays as the input gives them; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** "Odd" means an odd **place** in the line, not an odd student number and not an odd roll number. Student 6 can stand at place 1.
