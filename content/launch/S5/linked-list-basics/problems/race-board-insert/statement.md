A results board lists runners from the fastest (smallest time) at the top. Times are in hundredths of a second, so `1250` means 12.50 seconds. The board already has `n` runners in order. More runners are added **one by one**, keeping the times growing from top to bottom. A new runner with **the same time** as others goes **after all of them**.

**For each board, print the bib numbers from top to bottom after all the new runners are added.**

Keep the board as a singly linked list sorted by time. Write a function `insertSorted(head, x)` (in Python and C: `insert_sorted`) that links node `x` into its place and **returns the head**.

You may build real nodes, or keep them in arrays (an array pool): the runners of a board are nodes `1, 2, 3, …` in input order, node `i` has the time `tm[i]` and the next node `nxt[i]`, and node `0` plays the role of `nullptr` / `null`.

> **Note:** The board can start empty (`n = 0`). A new runner can be faster than everybody (the head changes) or slower than everybody (it goes after the last node). A **dummy** node in front of the head handles both.
