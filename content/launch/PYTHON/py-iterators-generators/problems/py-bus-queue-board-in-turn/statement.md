People wait in one queue at a bus stand. Buses come one after another, and each bus takes some people from the **front** of the queue.

**Write the function `board(queue, k)`.** `queue` is an **iterator** over the names, not a list. The function takes the next `k` names from it and returns them as a list, in queue order. It must not take even one name more: the next bus starts exactly where this one stopped. No bus asks for more people than are still waiting.

The program around the function is written for you. It calls `board` once for every bus with the **same** iterator, and at the end it prints the names still waiting.
