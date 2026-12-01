Every morning at Gyan Jyoti School, class 7 stands for assembly in two queues, queue A and queue B. In each queue the students already stand by height, shortest at the front: nobody is shorter than the student in front of them.

Today the PT teacher, Rawat sir, wants one single line for the march past, again shortest at the front. He builds it like this:

- he looks at the two students at the front of the two queues;
- the shorter one leaves his queue and joins the end of the new line;
- if both have the **same height, the student from queue A goes first**;
- when one queue is empty, the rest of the other queue walks in, in its own order.

Every student has a label: the queue letter and the place in that queue, counting from 1. `A3` is the third student of queue A.

**Print the labels of the new line, from front to back.**

Write a function `mergeQueues(a, b)` (in Python and C: `merge_queues`) that takes the heights of the two queues and returns the labels in order. Use two pointers, one at the front of each queue. You do not need to sort anything again.

> **Note:** The tie rule matters. Because A always wins a tie, students of the same height keep the order they had before: all of them from A first, then all of them from B, and each queue in its own order. A merge that keeps equal items in their old order is called **stable**.
