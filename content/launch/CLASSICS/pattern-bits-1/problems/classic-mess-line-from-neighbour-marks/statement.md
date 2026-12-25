At dinner, `n` students stand in one queue at the mess. Their tokens are the numbers `1` to `n`, each used by exactly one student, and `n` is **odd**.

The cook did not write down the queue. For every two neighbours he wrote only one mark: the XOR of their two tokens. So `marks[k]` is `line[k] XOR line[k + 1]`. XOR compares two numbers bit by bit: a bit of the result is `1` when the two bits differ. For example, `5 XOR 3` is `6`.

**Find the queue, from front to back.** The marks always come from a real queue, and for these rules there is exactly one such queue.

Write the function `restoreLine(n, marks)` (in Python and C: `restore_line`) that returns the `n` tokens in order. (In C it fills an array `line`.)
