A branch railway has the shape of a binary tree with the main junction at the top. Every station has its own code. Two neighbouring stations are joined by one section of line.

An engineer is at station `s`. The line **below** `s` is closed for repair, so his trolley must take its **first** section to the parent of `s`. After that it may go up or down, but never over the same section twice.

**List, in increasing order, the stations he can reach by riding exactly `k` sections.**

Write the function `upFirst(root, s, k)` (in Python and C: `up_first`) that returns this list.
