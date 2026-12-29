Boxes stand in one row, each with a code. Every sale names a position `p` from the left, and that box is removed; the boxes on its right move one place left. Positions count the boxes **still on the tray**, starting from `1`. **For each tray, print the codes left after all the sales, left to right, or `EMPTY` if none is left.**

Keep the row as a singly linked list whose head is the leftmost box. Write a function `deleteAt(head, p)` (in Python and C: `delete_at`) that removes the node at position `p` and **returns the head of the list after the removal**. Apply the sales one after another.

You may build real nodes, or keep them in arrays (an array pool): node `i` is the `i`-th box of the input, `nxt[i]` is its next node, and node `0` plays the role of `nullptr` / `null`.

> **Note:** Selling position `1` removes the head, so the head changes. A **dummy** node in front of the head makes position `1` work like every other position.
