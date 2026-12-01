On the notice board of Ganga Hostel, the warden, Meenakshi ma'am, pins every new notice **at the top**. All the older notices move one place down. Students read the board from the top.

Each notice has a number. You get the numbers in the order she pinned them. **For each board, print the notice numbers from the top of the board to the bottom.**

Keep each board as a singly linked list whose head is the top notice. Write a function `pushFront(head, v)` (in Python and C: `push_front`) that makes a new node with value `v`, links it in front of the current head, and **returns the new head**. Then walk the list from the head and print the values.

You may build real nodes with pointers or references, or keep the nodes in arrays (an array pool): node `i` has the value `val[i]` and the next node `nxt[i]`, and node `0` plays the role of `nullptr` / `null`.

> **Note:** A new board is an empty list: its head is `0` (null). The first `pushFront` must work on it too: the new node points to null and becomes the head.
