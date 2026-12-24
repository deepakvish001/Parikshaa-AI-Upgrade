At a family reunion, the family is drawn as a tree. Person `1` is the eldest. Under each person there is at most one **left** child and one **right** child.

Sweets are handed out in one queue. The queue for a person and all their descendants is made like this: first the person, then the whole queue of one child's side, then the whole queue of the other side. **The side with fewer people goes first.** If both sides have the same number of people, the left side goes first.

**Print the queue for the whole family.**

Write the function `sweetQueue(n, left, right)` (in Python and C: `sweet_queue`).
