A linked list of order slips has token numbers that **never go down** from the top. Some tokens appear more than once. **For each list, keep only the first slip of every token, then print how many slips were removed and the tokens left, from the top down.**

Slips are numbered `1` to `n`; these are only labels. `h` is the slip at the top, and `next[i]` is the slip right below `i`, or `0` if `i` is the last.

Write a function `removeDuplicates(tok, nxt, head)` (in Python and C: `remove_duplicates`) that unlinks the extra slips **by changing links only**, with `O(1)` extra memory, and returns how many it removed. You may build real nodes, or work on the arrays as given; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** The top slip always stays. Only the links below it change.
