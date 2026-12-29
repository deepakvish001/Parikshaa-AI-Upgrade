Every new notice is pinned **at the top** of a board. You get the notice numbers in the order they were pinned. **For each board, print the numbers from the top to the bottom.**

Keep each board as a singly linked list whose head is the top notice. Write a function `pushFront(head, v)` (in Python and C: `push_front`) that makes a new node with value `v`, links it in front of the current head, and **returns the new head**. Then walk the list from the head and print the values.

You may build real nodes, or keep them in arrays (an array pool): node `i` has the value `val[i]` and the next node `nxt[i]`, and node `0` plays the role of `nullptr` / `null`.

> **Note:** A new board is an empty list: its head is `0` (null). The first `pushFront` must work on it too: the new node points to null and becomes the head.
