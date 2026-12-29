Find the shortest length a row of letters `M` and `N` can be reduced to.

- Two **neighbouring letters of the same kind** may be replaced by **one letter of the other kind**: `MM` becomes `N`, and `NN` becomes `M`.
- The new letter stays in the same place, so the row gets one shorter.
- You may do this any number of times, in any order.

The row is a string of leaves: `M` is a mango leaf, `N` a neem leaf.

**Find the smallest number of leaves that can be left.** There are several rows, and each is solved on its own.

Write the function `shortestRow(s)` (in Python and C: `shortest_row`) that returns this number for one row.
