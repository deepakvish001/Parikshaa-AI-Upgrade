At the scout camp gate, leaves hang in a row on a string. Each leaf is a mango leaf `M` or a neem leaf `N`.

A scout may trade two **neighbouring leaves of the same kind** for **one leaf of the other kind**: `MM` becomes `N`, and `NN` becomes `M`. The new leaf hangs in the same place, and the row becomes one leaf shorter. The scout may trade as many times as he likes, in any order.

**Find the smallest number of leaves that can be left.** There are several rows, and each row is solved on its own.

Write the function `shortestRow(s)` (in Python and C: `shortest_row`) that returns this number for one row.
