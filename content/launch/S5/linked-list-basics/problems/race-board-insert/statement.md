On sports day at Sainik School Satara, the 100 m race is run in many heats. Coach Fernandes keeps a results board for the whole race: the fastest runner (the smallest time) is at the top, and the times grow as you go down. Times are in hundredths of a second, so `1250` means 12.50 seconds.

The board already has `n` runners, in order. Then the runners of the later heats are added **one by one**. Each new runner goes into the board so that the times still grow from top to bottom. If the new runner has **the same time** as runners already on the board, the new runner goes **after all of them**: whoever was on the board first stays ahead.

**For each board, print the bib numbers from the top to the bottom after all the new runners are added.**

Keep the board as a singly linked list sorted by time, with the head at the top. Write a function `insertSorted(head, x)` (in Python and C: `insert_sorted`) that links the new node `x` into its place and **returns the head**, which changes when the new runner is the fastest so far.

You may build real nodes with pointers or references, or keep the nodes in arrays (an array pool): the runners of a board are nodes `1, 2, 3, …` in the order of the input, node `i` has the time `tm[i]` and the next node `nxt[i]`, and node `0` plays the role of `nullptr` / `null`.

> **Note:** The board can start empty (`n = 0`). A new runner can be faster than everybody (the head changes) or slower than everybody (the new node goes at the end, after the last node). A **dummy** node in front of the head handles both.
