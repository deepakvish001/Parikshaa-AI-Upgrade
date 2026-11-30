The containers differ in 1 thing: which element comes out next.

| Container | Rule | Comes out next | Picture |
|---|---|---|---|
| stack | LIFO: last in, first out | the newest | a pile of plates |
| queue | FIFO: first in, first out | the oldest | a line at a counter |
| priority queue | best first | the smallest or largest | a triage desk |

Put in 20, 30, 10. The stack gives 10, 30, 20; the queue gives 20, 30, 10; a max priority queue gives 30, 20, 10, whatever the arrival order.

A **deque** is a double-ended queue: add and remove at both the front and the back. Use 1 end and it is a stack; add at the back and remove at the front and it is a queue.

> **Note:** None of these searches the middle cheaply. For "is x inside?" or "the 3rd element", use a set or a vector.
