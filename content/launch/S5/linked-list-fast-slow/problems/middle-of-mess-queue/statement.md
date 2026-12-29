A mess queue is a linked list of students, and each holds a token. **For each queue, print the token number of the middle student.**

Students are numbered `1` to `n` as labels. `h` is the student at the front, and `next[i]` is the student right behind `i`, or `0` if `i` is the last.

The front student is at place 1, the one behind at place 2, and so on. With an even number of students there are two middles: take the **second** one, nearer the back.

Write a function `middleNode(nxt, head)` that returns the middle student. Walk the queue **once** with `O(1)` extra memory: two markers that move along it, not a copy of it. You may build real nodes, or work on the arrays as given; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** For `n = 6` the middles are places 3 and 4, and the answer is place 4. For `n = 2` the answer is place 2, the last student.
