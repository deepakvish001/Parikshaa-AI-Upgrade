Two queues, A and B, each already stand by height, shortest at the front. Make one line, shortest at the front: look at the two front students; the shorter one joins the end of the new line. On the **same height, the student from queue A goes first**. When one queue is empty, the rest of the other follows in its own order.

A student's label is the queue letter and the place in that queue, counting from 1: `A3` is the third student of queue A. **Print the labels of the new line, from front to back.**

Write a function `mergeQueues(a, b)` (in Python and C: `merge_queues`) that takes the heights of the two queues and returns the labels in order. Use two pointers, one at the front of each queue. You do not need to sort again.

> **Note:** Because A wins every tie, students of the same height keep their earlier order: all from A, then all from B. A merge that keeps equal items in their old order is called **stable**.
