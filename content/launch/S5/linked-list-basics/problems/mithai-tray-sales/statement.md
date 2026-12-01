At Sharma Sweets in Indore, the boxes of mithai stand in one row on the counter tray. Each box has a code. A customer never names a code. She says "give me the third box from the left", and Sharma ji takes that box out and pushes the boxes on its right one place to the left, so the row has no gap.

The positions always count the boxes that are **still on the tray** at that moment, starting from `1` on the left. You get the row and the sales in order. **For each tray, print the codes of the boxes left after all the sales, from left to right. If no box is left, print `EMPTY`.**

Keep the row as a singly linked list: the head is the leftmost box. Write a function `deleteAt(head, p)` (in Python and C: `delete_at`) that removes the node at position `p` and **returns the head of the list after the removal**. Then apply the sales one after another.

You may build real nodes with pointers or references, or keep the nodes in arrays (an array pool): node `i` is the `i`-th box of the input, `nxt[i]` is its next node, and node `0` plays the role of `nullptr` / `null`.

> **Note:** Selling position `1` removes the head, so the head changes. A **dummy** node placed in front of the head makes position `1` work like every other position.
