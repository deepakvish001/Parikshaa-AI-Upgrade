Dinner time at the hostel mess. The students stand in one queue for the special kheer, and each student holds a token. Each student only remembers who stands **right behind** them. Students are numbered `1` to `n`, but the numbers are only labels: the queue can be in any order.

`h` is the student at the front. For every student `i`, `next[i]` is the student right behind `i`, or `0` if `i` is the last.

Maharaj ji gives the first bowl to the student standing in the **middle** of the queue. Count the places from the front: the front student is at place 1, the one behind at place 2, and so on. With an odd number of students there is one middle. With an even number there are two middles, and the kheer goes to the **second** one, the one nearer the back.

**For each queue, print the token number of the middle student.**

Write a function `middleNode(nxt, head)` that returns the middle student. Walk the queue **once**, and use `O(1)` extra memory: two markers that move along the queue, not a copy of it. You may build real nodes with pointers or references, or work on the arrays as the input gives them; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** For `n = 6` the middles are places 3 and 4. The answer is place 4. For `n = 2` the answer is place 2, the last student.
