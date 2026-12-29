Print a family tree in an order that always takes the side with fewer people first.

- Person `1` is the eldest. Under each person there is at most one **left** and one **right** child.
- The queue for a person and all their descendants is: first the person, then the whole queue of one child's side, then that of the other side.
- **The side with fewer people goes first.** If both sides have the same number of people, the left side goes first.

**Return the queue for the whole family.**

Write the function `sweetQueue(n, left, right)` (in Python and C: `sweet_queue`).
