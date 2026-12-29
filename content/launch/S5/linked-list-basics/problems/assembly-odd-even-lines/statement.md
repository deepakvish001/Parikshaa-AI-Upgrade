A line of `n` students is a linked list. **For each line, move the students at places 1, 3, 5, … to the front, followed by the students at places 2, 4, 6, …, and print the roll numbers in the new order.** Inside each group the old order is kept.

Students are numbered `1` to `n`; these numbers are only labels. The front student is at place 1, the one behind at place 2, and so on. `h` is the student at the front, and `next[i]` is the student right behind `i`, or `0` if `i` is the last. Each student has a roll number.

Write a function `regroup(nxt, head)` that makes the new line **only by changing the `next` links**, with `O(1)` extra memory (a few variables, or a couple of spare array slots), and returns the student at the front. You may build real nodes, or work on the arrays as given; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** "Odd" means an odd **place** in the line, not an odd student number or roll number. Student 6 can stand at place 1.
